view: kpi_card_demo {
  derived_table: {
    sql: SELECT 4761 AS total_conversations, 3705 AS user_conversations,
  1056 AS business_conversations, 1493 AS total_conversions,
  1150 AS user_conversions, 343 AS business_conversions,
  SAFE_DIVIDE(1493,4761) AS conversion_rate,
  SAFE_DIVIDE(1150,3705) AS user_conversion_rate,
  SAFE_DIVIDE(343,1056) AS business_conversion_rate,
  1560 AS forms_sent, SAFE_DIVIDE(1560,4761) AS forms_participation,
  654 AS form_conversions, 8900 AS current_messages, 9063 AS previous_messages ;;
  }
  measure: total_conversations {
    type: max
    sql: ${TABLE}.total_conversations ;;
    value_format: "#,##0"
  }
  measure: user_conversations {
    type: max
    sql: ${TABLE}.user_conversations ;;
    value_format: "#,##0"
  }
  measure: business_conversations {
    type: max
    sql: ${TABLE}.business_conversations ;;
    value_format: "#,##0"
  }
  measure: total_conversions {
    type: max
    sql: ${TABLE}.total_conversions ;;
    value_format: "#,##0"
  }
  measure: user_conversions {
    type: max
    sql: ${TABLE}.user_conversions ;;
    value_format: "#,##0"
  }
  measure: business_conversions {
    type: max
    sql: ${TABLE}.business_conversions ;;
    value_format: "#,##0"
  }
  measure: conversion_rate {
    type: max
    sql: ${TABLE}.conversion_rate ;;
    value_format: "0.0%"
  }
  measure: user_conversion_rate {
    type: max
    sql: ${TABLE}.user_conversion_rate ;;
    value_format: "0.0%"
  }
  measure: business_conversion_rate {
    type: max
    sql: ${TABLE}.business_conversion_rate ;;
    value_format: "0.0%"
  }
  measure: forms_sent {
    type: max
    sql: ${TABLE}.forms_sent ;;
    value_format: "#,##0"
  }
  measure: forms_participation {
    type: max
    sql: ${TABLE}.forms_participation ;;
    value_format: "0.0%"
  }
  measure: form_conversions {
    type: max
    sql: ${TABLE}.form_conversions ;;
    value_format: "#,##0"
  }
  measure: current_messages { type: max sql: ${TABLE}.current_messages ;; }
  measure: previous_messages { type: max sql: ${TABLE}.previous_messages ;; }
}
