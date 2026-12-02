-- Dados simulados; não cria nem altera tabelas.
SELECT 4761 AS total_conversations, 3705 AS user_conversations,
  1056 AS business_conversations, 1493 AS total_conversions,
  1150 AS user_conversions, 343 AS business_conversions,
  SAFE_DIVIDE(1493,4761) AS conversion_rate,
  SAFE_DIVIDE(1150,3705) AS user_conversion_rate,
  SAFE_DIVIDE(343,1056) AS business_conversion_rate,
  1560 AS forms_sent, SAFE_DIVIDE(1560,4761) AS forms_participation,
  654 AS form_conversions, 8900 AS current_messages, 9063 AS previous_messages;
