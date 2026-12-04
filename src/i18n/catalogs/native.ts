export default {
  message_0: {
    en: 'pg_restore is missing from the PostgreSQL tools folder. It is required to read .dump files.',
    'pt-BR':
      'Não há pg_restore na pasta das ferramentas do PostgreSQL — ele é preciso para ler arquivos .dump.',
  },
  message_1: {
    en: 'psql is missing from the PostgreSQL tools folder. It is required to run .sql scripts.',
    'pt-BR':
      'Não há psql na pasta das ferramentas do PostgreSQL — ele é preciso para rodar scripts .sql.',
  },
  message_2: {
    en: 'pg_dump was not found. Install the PostgreSQL tools or select their folder in Settings › PostgreSQL.',
    'pt-BR':
      'O pg_dump não foi encontrado. Instale as ferramentas do PostgreSQL ou escolha a pasta em Preferências › PostgreSQL.',
  },
  message_3: {
    en: 'Could not open {arg0}: {arg1}',
    'pt-BR': 'Não foi possível abrir {arg0}: {arg1}',
  },
  message_4: {
    en: 'Could not read {arg0}: {arg1}',
    'pt-BR': 'Não foi possível ler {arg0}: {arg1}',
  },
  message_5: {
    en: 'Could not write {arg0}: {arg1}',
    'pt-BR': 'Não foi possível gravar {arg0}: {arg1}',
  },
  message_6: {
    en: 'Choose a .dump or .sql file. Directory-format backups are not supported.',
    'pt-BR':
      'Escolha um arquivo .dump ou .sql (backups em pasta não são suportados).',
  },
  message_7: {
    en: 'The file is empty.',
    'pt-BR': 'O arquivo está vazio.',
  },
  message_8: {
    en: 'The file is compressed (.gz). Decompress it before restoring.',
    'pt-BR': 'O arquivo está compactado (.gz). Descompacte antes de restaurar.',
  },
  message_9: {
    en: 'Tar-format backups are not supported. Generate a .dump (custom format) or .sql file.',
    'pt-BR':
      'Backups no formato tar não são suportados. Gere um .dump (formato custom) ou um .sql.',
  },
  message_10: {
    en: 'This does not appear to be a PostgreSQL backup (.dump) or SQL script.',
    'pt-BR': 'Não parece um backup do PostgreSQL (.dump) nem um script SQL.',
  },
  message_11: {
    en: 'Could not run pg_restore: {arg0}',
    'pt-BR': 'Não foi possível executar o pg_restore: {arg0}',
  },
  message_12: {
    en: 'pg_restore could not read the file.',
    'pt-BR': 'O pg_restore não conseguiu ler o arquivo.',
  },
  message_13: {
    en: 'For SQL scripts, ownership, permissions, and DROP statements are applied as written in the file.',
    'pt-BR':
      'No script SQL, dono, permissões e DROP são os que estão no arquivo.',
  },
  message_14: {
    en: '"Drop before creating" only applies to SQL scripts. For .dump files, choose this option when restoring.',
    'pt-BR':
      '"Apagar antes de criar" só vale no script SQL; no .dump, escolha isso na restauração.',
  },
  message_15: {
    en: '"Drop before creating" cannot be combined with "Data only".',
    'pt-BR': '"Apagar antes de criar" não combina com "Só dados".',
  },
  message_16: {
    en: '"INSERT instead of COPY" only applies to SQL scripts.',
    'pt-BR': '"INSERT em vez de COPY" só vale no script SQL.',
  },
  message_17: {
    en: '"INSERT instead of COPY" cannot be combined with "Structure only".',
    'pt-BR': '"INSERT em vez de COPY" não combina com "Só estrutura".',
  },
  message_18: {
    en: '{arg0} exited with code {arg1}.',
    'pt-BR': '{arg0} terminou com o código {arg1}.',
  },
  message_19: {
    en: '{arg0} was interrupted.',
    'pt-BR': '{arg0} foi interrompido.',
  },
  message_20: {
    en: 'The folder {arg0} does not exist.',
    'pt-BR': 'A pasta {arg0} não existe.',
  },
  message_21: {
    en: 'No pg_dump found in {arg0}.',
    'pt-BR': 'Não há pg_dump em {arg0}.',
  },
  message_22: {
    en: '{arg0} did not respond to --version.',
    'pt-BR': '{arg0} não respondeu ao --version.',
  },
  message_23: {
    en: 'Could not run {arg0}: {arg1}',
    'pt-BR': 'Não foi possível executar {arg0}: {arg1}',
  },
  message_24: {
    en: 'Could not read the version from {arg0}.',
    'pt-BR': 'Versão ilegível em {arg0}.',
  },
  message_25: {
    en: 'Could not run {arg0}: {arg1}',
    'pt-BR': 'Não foi possível executar o {arg0}: {arg1}',
  },
  message_26: {
    en: '{arg0} failed: {arg1}',
    'pt-BR': '{arg0} falhou: {arg1}',
  },
  message_27: {
    en: 'Could not read output from {arg0}: {arg1}',
    'pt-BR': 'Não foi possível ler a saída do {arg0}: {arg1}',
  },
  message_28: {
    en: 'The generated file is missing ({arg0}): {arg1}',
    'pt-BR': 'O arquivo gerado sumiu ({arg0}): {arg1}',
  },
  message_29: {
    en: 'Update endpoint is not allowed: {arg0}',
    'pt-BR': 'Endpoint de atualização não permitido: {arg0}',
  },
  message_30: {
    en: 'Log truncated at {arg0} messages. Remaining messages from this run were discarded',
    'pt-BR':
      'Log truncado em {arg0} mensagens; as demais desta execução foram descartadas',
  },
  message_31: {
    en: 'Rows returned: {arg0} · {arg1} ms',
    'pt-BR': '{arg0} linha(s) retornada(s) · {arg1} ms',
  },
  message_32: {
    en: 'Rows affected: {arg0} · {arg1} ms',
    'pt-BR': '{arg0} linha(s) afetada(s) · {arg1} ms',
  },
  message_33: {
    en: 'Completed without rows · {arg0} ms',
    'pt-BR': 'Concluído sem linhas · {arg0} ms',
  },
  message_34: {
    en: '# "SET transaction_timeout = 0;" omitted: the server is older than version 17 and does not support it',
    'pt-BR':
      '# sem a linha "SET transaction_timeout = 0;": o servidor é anterior ao 17 e não a conhece',
  },
  message_35: {
    en: 'empty query',
    'pt-BR': 'consulta vazia',
  },
  message_36: {
    en: 'the query could not be parsed',
    'pt-BR': 'Não foi possível interpretar a consulta',
  },
  message_37: {
    en: 'only one statement is allowed',
    'pt-BR': 'Só é permitido um comando',
  },
  message_38: {
    en: 'only read queries (SELECT) are allowed',
    'pt-BR': 'Só são permitidas consultas de leitura (SELECT)',
  },
  message_39: {
    en: '{arg0} is not allowed in a read query',
    'pt-BR': '{arg0} não é permitido em uma consulta de leitura',
  },
  message_40: {
    en: 'SELECT INTO is not allowed',
    'pt-BR': 'SELECT INTO não é permitido',
  },
  message_41: {
    en: 'locking clauses (FOR UPDATE/SHARE) are not allowed',
    'pt-BR': 'Cláusulas de bloqueio (FOR UPDATE/SHARE) não são permitidas',
  },
  message_42: {
    en: 'function {arg0} is not allowed',
    'pt-BR': 'A função {arg0} não é permitida',
  },
  message_43: {
    en: 'Unicode-escaped identifiers are not allowed',
    'pt-BR': 'Identificadores com escapes Unicode não são permitidos',
  },
  message_44: {
    en: 'empty operation',
    'pt-BR': 'operação vazia',
  },
  message_45: {
    en: '{arg0} writes to the database and is not allowed',
    'pt-BR': '{arg0} grava no banco e não é permitido',
  },
  message_46: {
    en: 'pipeline stage {arg0} is not allowed',
    'pt-BR': 'A etapa de pipeline {arg0} não é permitida',
  },
  message_47: {
    en: '{arg0} runs JavaScript on the server and is not allowed',
    'pt-BR': '{arg0} executa JavaScript no servidor e não é permitido',
  },
  message_48: {
    en: 'only collections of the current database can be read (no system collections)',
    'pt-BR':
      'Só é possível ler coleções do banco atual (exceto coleções do sistema)',
  },
  message_49: {
    en: 'each pipeline stage must be an object with exactly one stage',
    'pt-BR':
      'Cada etapa do pipeline deve ser um objeto com exatamente uma etapa',
  },
  message_50: {
    en: 'empty plan',
    'pt-BR': 'plano vazio',
  },
  message_51: {
    en: 'KEYS is not allowed: use SCAN with MATCH, the app walks the cursor',
    'pt-BR':
      'KEYS não é permitido: use SCAN com MATCH, o app percorre o cursor',
  },
  message_52: {
    en: '{arg0} runs a script on the server and is not allowed',
    'pt-BR': '{arg0} executa um script no servidor e não é permitido',
  },
  message_53: {
    en: '{arg0} is not one of the read commands a plan can use',
    'pt-BR':
      '{arg0} não está entre os comandos de leitura permitidos em um plano',
  },
  message_54: {
    en: 'SCAN cannot run inside a foreach: scan once and iterate over its keys',
    'pt-BR':
      'SCAN não pode ser executado dentro de foreach: faça a busca uma vez e percorra suas chaves',
  },
  message_55: {
    en: 'collection is empty',
    'pt-BR': 'collection está vazio',
  },
  message_56: {
    en: '{arg0} is not used by {arg1}',
    'pt-BR': '{arg0} não é usado por {arg1}',
  },
  message_57: {
    en: 'limit must be at least 1',
    'pt-BR': 'limit deve ser pelo menos 1',
  },
  message_58: {
    en: 'skip must not be negative',
    'pt-BR': 'skip não pode ser negativo',
  },
  message_59: {
    en: 'aggregate requires pipeline',
    'pt-BR': 'aggregate exige pipeline',
  },
  message_60: {
    en: 'distinct requires field',
    'pt-BR': 'distinct exige field',
  },
  message_61: {
    en: '{arg0} must be an object',
    'pt-BR': '{arg0} deve ser um objeto',
  },
  message_62: {
    en: '{arg0} must be a document, not a value',
    'pt-BR': '{arg0} deve ser um documento, não um valor',
  },
  invalid_mongo_operation: {
    en: 'the operation is not a valid mongo-operation JSON: {arg0}',
    'pt-BR': 'A operação não é um JSON mongo-operation válido: {arg0}',
  },
  mongo_operation_not_allowed: {
    en: 'operation {arg0} is not allowed: use find, aggregate, countDocuments or distinct',
    'pt-BR':
      'A operação {arg0} não é permitida: use find, aggregate, countDocuments ou distinct',
  },
  invalid_redis_plan: {
    en: 'the plan is not a valid redis-plan JSON ({arg0})',
    'pt-BR': 'O plano não é um JSON redis-plan válido ({arg0})',
  },
  no_steps: {
    en: 'the plan has no steps',
    'pt-BR': 'O plano não tem etapas',
  },
  too_many_steps: {
    en: 'the plan has more than {arg0} steps',
    'pt-BR': 'O plano tem mais de {arg0} etapas',
  },
  bad_step_id: {
    en: 'step id "{arg0}" must match ^[a-z][a-z0-9_]{0,31}$',
    'pt-BR':
      'O identificador da etapa "{arg0}" deve corresponder a ^[a-z][a-z0-9_]{0,31}$',
  },
  duplicate_step_id: {
    en: 'step id "{arg0}" is repeated',
    'pt-BR': 'O identificador da etapa "{arg0}" está repetido',
  },
  bad_command: {
    en: 'step "{arg0}": command must be an uppercase Redis command name',
    'pt-BR':
      'Etapa "{arg0}": command deve ser o nome de um comando Redis em letras maiúsculas',
  },
  too_many_args: {
    en: 'step "{arg0}" has more than {arg1} arguments',
    'pt-BR': 'A etapa "{arg0}" tem mais de {arg1} argumentos',
  },
  arg_too_long: {
    en: 'step "{arg0}" has an argument longer than {arg1} characters',
    'pt-BR': 'A etapa "{arg0}" tem um argumento com mais de {arg1} caracteres',
  },
  unknown_foreach: {
    en: 'step "{arg0}": foreach must name an earlier step',
    'pt-BR': 'Etapa "{arg0}": foreach deve indicar uma etapa anterior',
  },
  item_without_foreach: {
    en: 'step "{arg0}" uses $item without foreach',
    'pt-BR': 'A etapa "{arg0}" usa $item sem foreach',
  },
  unknown_output: {
    en: 'output "{arg0}" is not a step of the plan',
    'pt-BR': 'A saída "{arg0}" não é uma etapa do plano',
  },
  guard_empty: {
    en: 'The operation is empty.',
    'pt-BR': 'A operação está vazia.',
  },
  guard_unparseable: {
    en: 'The operation could not be parsed.',
    'pt-BR': 'Não foi possível interpretar a operação.',
  },
  guard_multiple_statements: {
    en: 'Only one statement is allowed.',
    'pt-BR': 'Só é permitido um comando.',
  },
  guard_not_a_query: {
    en: 'Only read operations are allowed.',
    'pt-BR': 'Só são permitidas operações de leitura.',
  },
  guard_write_keyword: {
    en: 'The query contains a write command.',
    'pt-BR': 'A consulta contém um comando de escrita.',
  },
  guard_select_into: {
    en: 'SELECT INTO is not allowed.',
    'pt-BR': 'SELECT INTO não é permitido.',
  },
  guard_locking_clause: {
    en: 'Locking clauses are not allowed.',
    'pt-BR': 'Cláusulas de bloqueio não são permitidas.',
  },
  guard_forbidden_function: {
    en: 'The query uses a function that is not allowed.',
    'pt-BR': 'A consulta usa uma função não permitida.',
  },
  guard_unicode_escape: {
    en: 'Unicode-escaped identifiers are not allowed.',
    'pt-BR': 'Identificadores com escapes Unicode não são permitidos.',
  },
  guard_write_stage: {
    en: 'The pipeline contains a write stage.',
    'pt-BR': 'O pipeline contém uma etapa de escrita.',
  },
  guard_forbidden_stage: {
    en: 'The pipeline contains a stage that is not allowed.',
    'pt-BR': 'O pipeline contém uma etapa não permitida.',
  },
  guard_javascript: {
    en: 'Server-side JavaScript is not allowed.',
    'pt-BR': 'JavaScript no servidor não é permitido.',
  },
  guard_forbidden_collection: {
    en: 'This collection cannot be read.',
    'pt-BR': 'Não é permitido ler esta coleção.',
  },
  guard_malformed_stage: {
    en: 'The pipeline contains an invalid stage.',
    'pt-BR': 'O pipeline contém uma etapa inválida.',
  },
  guard_keys: {
    en: 'KEYS is not allowed. Use SCAN.',
    'pt-BR': 'KEYS não é permitido. Use SCAN.',
  },
  guard_script: {
    en: 'Server-side scripts are not allowed.',
    'pt-BR': 'Scripts no servidor não são permitidos.',
  },
  guard_write: {
    en: 'Write commands are not allowed.',
    'pt-BR': 'Comandos de escrita não são permitidos.',
  },
  guard_not_allowed: {
    en: 'This command is not allowed.',
    'pt-BR': 'Este comando não é permitido.',
  },
  guard_scan_in_foreach: {
    en: 'SCAN cannot run inside foreach.',
    'pt-BR': 'SCAN não pode ser executado dentro de foreach.',
  },
  guard_invalid_output: {
    en: 'The assistant returned an invalid response.',
    'pt-BR': 'O assistente retornou uma resposta inválida.',
  },
  scan_cursor: {
    en: 'SCAN must start at cursor 0: the app walks the cursor',
    'pt-BR': 'SCAN deve começar no cursor 0: o app percorre o cursor',
  },
  scan_option: {
    en: 'SCAN option {arg0} needs a value',
    'pt-BR': 'A opção {arg0} de SCAN precisa de um valor',
  },
  scan_count: {
    en: 'SCAN COUNT must be a positive integer',
    'pt-BR': 'SCAN COUNT deve ser um inteiro positivo',
  },
  scan_options: {
    en: 'SCAN accepts only MATCH, COUNT and TYPE, once each',
    'pt-BR': 'SCAN aceita apenas MATCH, COUNT e TYPE, uma vez cada',
  },
  returned_status: {
    en: 'Rows returned: {arg0} · {arg1}',
    'pt-BR': 'Linhas retornadas: {arg0} · {arg1}',
  },
  affected_status: {
    en: 'Rows affected: {arg0} · {arg1}',
    'pt-BR': 'Linhas alteradas: {arg0} · {arg1}',
  },
  completed_status: {
    en: 'Completed without rows · {arg0}',
    'pt-BR': 'Concluído sem linhas · {arg0}',
  },
} as const;
