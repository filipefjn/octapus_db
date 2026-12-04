export default {
  the_assistant_sees_recurring_values_in_text_fields_such: {
    en: 'The assistant sees recurring values in text fields such as status and type from a sample of documents to build accurate filters. Names, email addresses, personal ID numbers, and free text are excluded. When off, it sees only field names and types.',
    'pt-BR':
      'De uma amostra dos documentos, o assistente vê os valores que se repetem em campos de texto como status e tipo, para acertar os filtros. Nomes, e-mails, documentos e texto livre ficam de fora. Desligado, ele vê só os nomes e os tipos dos campos.',
  },
  octapus_connections_to_this_server_use_the_selected_session: {
    en: "Octapus connections to this server use the selected session time zone. The database displays time zone-aware columns (timestamptz) in that zone and uses it to interpret times entered without a zone, so edits are saved at the correct instant. This does not change the database or affect other clients. It also applies to editor queries (now(), current_date). When off, values use the database's original time zone.",
    'pt-BR':
      'As conexões do Octapus com este servidor abrem a sessão no fuso escolhido: o banco mostra as colunas com fuso (timestamptz) nele e lê nele um horário digitado sem fuso, então o que você edita é gravado no instante certo. Nada muda no banco nem para outros clientes. Vale também para as queries do editor (now(), current_date). Desligado, vem o retorno original do banco.',
  },
  comma_separated_patterns_matches_any_text_matches_one_character: {
    en: 'Comma-separated patterns: * matches any text, ? matches one character, and a leading ! excludes matches. Leave empty to show all.',
    'pt-BR':
      'Padrões separados por vírgula: * qualquer trecho, ? um caractere, ! na frente exclui. Vazio mostra todos.',
  },
  edit_server: {
    en: 'Edit server',
    'pt-BR': 'Editar Servidor',
  },
  add_server: {
    en: 'Add server',
    'pt-BR': 'Adicionar Servidor',
  },
  remove: {
    en: 'Remove',
    'pt-BR': 'Remover',
  },
  close: {
    en: 'Close',
    'pt-BR': 'Fechar',
  },
  test_connection: {
    en: 'Test connection',
    'pt-BR': 'Testar conexão',
  },
  save: {
    en: 'Save',
    'pt-BR': 'Salvar',
  },
  database: {
    en: 'Database',
    'pt-BR': 'Banco',
  },
  server_name: {
    en: 'Server name',
    'pt-BR': 'Nome do servidor',
  },
  type_here: {
    en: 'Type here...',
    'pt-BR': 'Digite aqui...',
  },
  group: {
    en: 'Group',
    'pt-BR': 'Grupo',
  },
  no_group: {
    en: 'No group',
    'pt-BR': 'Sem grupo',
  },
  database_file: {
    en: 'Database file',
    'pt-BR': 'Arquivo do banco',
  },
  users_you_data_app_db: {
    en: '/Users/you/data/app.db',
    'pt-BR': '/Users/voce/dados/app.db',
  },
  port: {
    en: 'Port',
    'pt-BR': 'Porta',
  },
  user: {
    en: 'User',
    'pt-BR': 'Usuário',
  },
  password: {
    en: 'Password',
    'pt-BR': 'Senha',
  },
  no_password: {
    en: 'No password',
    'pt-BR': 'Sem senha',
  },
  keep_stored_password: {
    en: 'Keep stored password',
    'pt-BR': 'Manter a senha salva',
  },
  the_stored_password_will_be_removed_when_you_save: {
    en: 'The stored password will be removed when you save.',
    'pt-BR': 'A senha salva será removida ao salvar.',
  },
  leave_empty_to_keep_the_stored_password: {
    en: 'Leave empty to keep the stored password. ',
    'pt-BR': 'Em branco, a senha salva continua valendo. ',
  },
  remove_stored_password: {
    en: 'Remove stored password',
    'pt-BR': 'Remover a senha salva',
  },
  default_database: {
    en: 'Default database',
    'pt-BR': 'Banco de dados padrão',
  },
  connection_uri_optional_atlas_redis_cloud: {
    en: 'Connection URI (optional, Atlas, Redis Cloud...)',
    'pt-BR': 'URI de conexão (opcional — Atlas, Redis Cloud...)',
  },
  encryption_ssl_tls: {
    en: 'Encryption (SSL/TLS)',
    'pt-BR': 'Criptografia (SSL/TLS)',
  },
  custom_ca_optional: {
    en: 'Custom CA (optional)',
    'pt-BR': 'CA própria (opcional)',
  },
  trusted_system_cas: {
    en: 'Trusted system CAs',
    'pt-BR': 'CAs confiáveis do sistema',
  },
  choose: {
    en: 'Choose…',
    'pt-BR': 'Escolher…',
  },
  visible_databases_optional: {
    en: 'Visible databases (optional)',
    'pt-BR': 'Databases visíveis (opcional)',
  },
  visible_schemas_optional: {
    en: 'Visible schemas (optional)',
    'pt-BR': 'Schemas visíveis (opcional)',
  },
  display_times_in_another_time_zone: {
    en: 'Display times in another time zone',
    'pt-BR': 'Mostrar horários em outro fuso',
  },
  time_zone: {
    en: 'Time zone',
    'pt-BR': 'Fuso horário',
  },
  show_common_values_to_the_assistant: {
    en: 'Show common values to the assistant',
    'pt-BR': 'Mostrar ao assistente os valores mais comuns',
  },
  connection_successful: {
    en: 'Connection successful.',
    'pt-BR': 'Conexão bem-sucedida.',
  },
  confirm_removal: {
    en: 'Confirm removal',
    'pt-BR': 'Confirmar remoção',
  },
  are_you_sure_you_want_to_remove_this_server: {
    en: 'Are you sure you want to remove this server? This cannot be undone.',
    'pt-BR':
      'Tem certeza que deseja remover este servidor? Esta ação não pode ser desfeita.',
  },
  ca_certificate_pem: {
    en: 'CA certificate (PEM)',
    'pt-BR': 'Certificado da CA (PEM)',
  },
  certificate: {
    en: 'Certificate',
    'pt-BR': 'Certificado',
  },
  server_updated: {
    en: 'Server updated.',
    'pt-BR': 'Servidor atualizado.',
  },
  server_added: {
    en: 'Server added.',
    'pt-BR': 'Servidor adicionado.',
  },
  server_removed: {
    en: 'Server removed.',
    'pt-BR': 'Servidor removido.',
  },
} as const;
