module "status_db" {
  source = "./modules/database"

  db_name = "status_page_platform"
}

module "status_cache" {
  source = "./modules/redis"

  cluster_mode = false
}

module "reliability_monitoring" {
  source = "./modules/monitoring"

  retention_days = 365
}

resource "kubernetes_namespace" "reliability_ops" {
  metadata {
    name = "status-page-as-code"
    labels = {
      "reliability.ops/managed" = "true"
    }
  }
}

resource "kubernetes_config_map" "status_configs" {
  metadata {
    name      = "status-global-configs"
    namespace = kubernetes_namespace.reliability_ops.metadata[0].name
  }

  data = {
    "computation-mode"     = "aggregate"
    "incident-retention"   = "P1Y"
    "notification-retry"   = "3"
    "public-page-caching"  = "true"
  }
}
