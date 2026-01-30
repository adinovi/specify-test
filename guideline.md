3 - Developer Guideline — Metodologia e Standard di Unit Testing



Di Di Novi Antonio

15

Aggiungi una reazione
Icona dell'appNumbered Headings
Icona dell'appAura Table Filter
 

1 Scopo e contesto
1.1 Introduzione
1.2 A Chi è Destinato
1.3 Come Usare Questo Documento
2 Concetti Base
2.1 Definizioni
2.2 New Code e Overall Code
2.3 Principi di qualità dei test
2.4 Cos'è e cosa non è un Unit Test
3 Struttura del test (scrittura)
3.1 Il Pattern AAA
3.2 Naming Convention
3.3 Isolamento delle Dipendenze
4 Il Ciclo di Vita di un Test
4.1 Categoria 1: Creazione Mock
4.2 Categoria 2: Stubbing (Configurazione Risposte)
4.3 Categoria 3: Assertions (Verifica Valori)
4.4 Categoria 4: Verification (Verifica Interazioni)
4.5 Categoria 5: Argument Matchers
4.6 Differenze Chiave:  when() vs verify()
4.7 Tabella Riassuntiva Completa
5 Strategie di copertura e qualità
5.1 Test Data Management
5.2 Boundary Testing
5.3 Cosa Testare e Cosa Escludere
6 Manutenibilità e casi speciali
6.1 Anti-Pattern da Evitare
6.2 Gestione del Codice Legacy
7 Operatività quotidiana
7.1 Checklist Best Practices Pre-Push
7.2 Quick Reference Card
Scopo e contesto
Introduzione
🎯 Scopo del Documento
Questo documento fornisce le linee guida operative per la scrittura di test unitari di qualità.  

È destinato a tutti gli sviluppatori e definisce gli standard obbligatori e le best practice raccomandate.

---

## ⚡ NEW: Automated Unit Test Generation

**This project now includes complete automation for generating unit tests!**

Instead of writing tests manually following this guide, you can now use the **Speckit Unit Testing Framework** to automatically generate comprehensive test suites that follow all principles in this document.

### Quick Start
```bash
/speckit.specify unit tests for [your method name]
/speckit.plan
/speckit.tasks
/speckit.implement
```

Result: Comprehensive test suite with 90-100% coverage, AAA pattern, F.I.R.S.T. principles, and priority-based organization (P1/P2/P3).

### Documentation
- **Complete Guide**: [UNIT-TESTING-AUTOMATION.md](UNIT-TESTING-AUTOMATION.md)
- **Quick Reference**: [QUICK-REFERENCE.md](QUICK-REFERENCE.md)
- **File Index**: [FILE-INDEX.md](FILE-INDEX.md)
- **Templates**: `.specify/templates/spec-template-unit-tests.md`
- **Example**: `specs/002-capitalize-tests/` (14 tests, 100% coverage)

### Key Features
✅ AAA Pattern (Arrange-Act-Assert) with explicit comments  
✅ F.I.R.S.T. Principles (Fast, Isolated, Repeatable, Self-validating, Timely)  
✅ Priority Organization (P1 basic → P2 edge cases → P3 advanced)  
✅ Edge Case Coverage (Empty, Whitespace, Special Chars, Boundary, Unicode)  
✅ Constitutional Compliance (all principles from this guide enforced automatically)

**The automation follows every principle documented in this guideline.**

---

A Chi è Destinato
👨‍💻 Sviluppatori: Riferimento quotidiano per la scrittura dei test

👩‍💼 Tech Lead: Base per le code review dei test

🆕 Nuovi membri: Guida per l'onboarding

Come Usare Questo Documento
Sezione

Quando Consultarla

Principi Fondamentali 

Prima di iniziare a scrivere test 

Pattern AAA 

Ogni volta che scrivi un test 

Naming Convention 

Per nominare i test 

Anti-Pattern 

Durante le code review 

Checklist Pre-Push 

Prima di ogni push 

Concetti Base
3a758664-afa3-47a2-a504-9d4ed3b089f3.png
Testing Pyramid
Definizioni
Unit Test
Il test di unità è un’attività di verifica che riguarda la più piccola componente software dotata di una specifica, valutata in condizioni controllate e isolate.
L’obiettivo è verificare che l’unità implementi correttamente i propri requisiti funzionali e le proprie interfacce interne, garantendo che il comportamento osservato sia deterministico e ripetibile.

Obiettivi:
L’attività di test di unità ha lo scopo di:

Accertare la conformità dell’unità ai requisiti funzionali e alle specifiche di progettazione a livello di componente.

Validare la correttezza delle operazioni interne, inclusi calcoli, condizioni logiche e stati interni.

Stabilire che l’unità rispetti i contratti di interfaccia previsti (pre‑condizioni, post‑condizioni e invarianti).

Garantire che l’unità possa essere integrata in livelli superiori senza introdurre difetti sistemici.

Condizioni operative:

L’unità deve essere verificata in isolamento, mediante la sostituzione delle dipendenze non locali con elementi simulati (stub, mock, driver).

I risultati devono essere deterministici, ripetibili e misurabili attraverso criteri di copertura riconosciuti (es.: branch coverage, condition coverage).

 

Integration Test
Il test di integrazione è il processo mediante il quale si verifica il comportamento di un insieme di unità o componenti interconnesse, considerate come un’entità funzionale aggregata.
In conformità con i framework IEEE per il Software Integration Process, tale test valuta:

la correttezza delle interfacce, dei protocolli di comunicazione e del flusso dei dati tra componenti software integrati.

 

E2E Test
Un test end‑to‑end è una forma di verifica sistemica condotta sull’insieme completo delle componenti hardware, software e infrastrutturali necessarie all’esecuzione di un flusso operativo completo.
In accordo con la terminologia IEEE relativa al System Testing:

il test end‑to‑end verifica la conformità del sistema, come entità integrata, ai requisiti funzionali, prestazionali, di sicurezza e di interfaccia definiti a livello utente o a livello di sistema.

New Code e Overall Code
New Code (Sonar)
Significato  
In Sonar, New Code è la porzione di codice “recente” su cui si applicano le politiche principali (Quality Gate). È il perimetro usato per evitare di bloccare l’evoluzione del software a causa di debito tecnico storico.

Come viene determinato 

Vedi 
2 - Operating Model & Tooling (SonarCloud, CI/CD, dashboard, knowledge base)
 

Copertura su New Code: cosa misura davvero
Su New Code, Sonar calcola la coverage a partire dal report e la espone con diverse “lenti”:

Line Coverage (copertura linee): percentuale di righe di codice eseguite almeno una volta dai test.  
Limite: eseguire una riga non implica aver validato tutte le varianti/ramificazioni (edge case).

Condition / Branch Coverage (copertura condizioni/rami): percentuale di rami decisionali coperti (es. if/else, switch, ternari, condizioni composte con &&/||).  
Valore aggiunto: è un proxy migliore della copertura degli edge case, perché evidenzia rami/condizioni non esercitati.

Regola pratica: per stimare meglio la qualità della suite sul new code, guardare non solo “New Code coverage”, ma anche le Uncovered Conditions (condizioni non coperte) e la branch/condition coverage.

Implicazioni operative

“New Code coverage” misura la copertura solo del nuovo/modificato.  
Non è una metrica di qualità globale del repository, ma una metrica di controllo del cambiamento.

Per evitare risultati fuorvianti:

lo scan Sonar deve avvenire dopo l’esecuzione dei test e la generazione del report (es. Java JaCoCo XML),

nello stesso workspace (o con artifact ripristinati correttamente),

puntando al report corretto (single vs aggregate).

Overall Coverage (Full Code / Repository Coverage)
Significato  
Per overall coverage (o “full code coverage”) si intende la copertura complessiva calcolata sull’intero codebase analizzato (non solo sul New Code). In Sonar tipicamente corrisponde alla metrica “Coverage” del progetto/branch.

Uso previsto nel playbook

L’overall coverage è usata come metrica di trend (osservabilità nel tempo), non come gate di merge.

Limiti

Può essere influenzata da:

debito tecnico storico,

scelte di esclusione (generated, infrastruttura),

mix di unit/integration test inclusi nel report,

cambi di struttura del repo (moduli, packaging).

È utile per monitorare direzione e regressioni, ma non sostituisce la qualità del testing sul New Code.

Principi di qualità dei test
Le 5 Proprietà di un Buon Unit Test (F.I.R. S.T.)
Proprietà

Significato

Cosa Significa in Pratica

F 

Fast 

Esecuzione in millisecondi (< 100ms) 

I 

Isolated 

Nessuna dipendenza da DB, API, filesystem 

R 

Repeatable 

Stesso risultato ogni volta, ovunque 

S 

Self-validating 

Pass/Fail automatico, no ispezione manuale 

T 

Timely 

Scritto insieme (o prima) del codice 

Cos'è e cosa non è un Unit Test
✅ È un Unit Test se:
✅ UNIT TEST

Testa UNA singola unità logica

Esegue in millisecondi

Non tocca risorse esterne (DB, API, File)

Produce sempre lo stesso risultato

È indipendente dagli altri test

Ha almeno un assert significativo

❌ NON è un Unit Test se:
Tipo di Test

Perché NON è Unit Test

Classificazione Corretta

Chiama un database reale 

Dipendenza esterna, lento 

Integration Test 

Chiama API HTTP 

Dipendenza esterna, non deterministico 

Integration Test 

Usa Selenium/Playwright 

Testa l'intero sistema 

E2E Test 

Contiene Thread.sleep() 

Non deterministico 

Da refactorare 

Dipende dall'ordine di esecuzione 

Non isolato 

Da refactorare 

Richiede setup manuale 

Non automatico 

Da refactorare 

Struttura del test (scrittura)
Il Pattern AAA
✅ Standard Obbligatorio
Ogni test DEVE seguire la struttura AAA (Arrange-Act-Assert) con commenti espliciti. 

Struttura


@Test
void shouldCalculateDiscountForPremiumCustomer() {
    // ═══════════════════════════════════════════════════════════
    // ARRANGE - Prepara il contesto e i dati di test
    // ═══════════════════════════════════════════════════════════
    Customer customer = CustomerFactory.premium();
    Order order = new Order(customer, Money.of(100, EUR));
    DiscountService service = new DiscountService(mockRepository);
    when(mockRepository.findActiveDiscount()).thenReturn(Discount.of(15));
    // ═══════════════════════════════════════════════════════════
    // ACT - Esegui l'azione da testare (UNA sola azione)
    // ═══════════════════════════════════════════════════════════
    Money discount = service.calculateDiscount(order);
    // ═══════════════════════════════════════════════════════════
    // ASSERT - Verifica il risultato atteso
    // ═══════════════════════════════════════════════════════════
    assertThat(discount).isEqualTo(Money.of(15, EUR));
    verify(mockRepository).findActiveDiscount();
}
Regole del Pattern AAA
Fase

Regole

Errori Comuni

Arrange 

Setup completo del contesto 

Mescolare setup con logica di test 

Act 

UNA sola azione da testare 

Multiple chiamate al SUT 

Assert 

Verifiche correlate logicamente 

Assert non correlati tra loro 

❌ Anti-Esempio


// SBAGLIATO:  Nessuna struttura, difficile da capire
@Test
void testDiscount() {
    assertEquals(15, new DiscountService().calc(new Order(new Customer("x", true), 100)));
}
✅ Stesso Test Corretto


// CORRETTO: Struttura chiara, facile da capire e mantenere
@Test
void shouldCalculateFifteenPercentDiscount_whenCustomerIsPremium() {
    // Arrange
    Customer premiumCustomer = CustomerFactory.premium();
    Order order = OrderFactory.withCustomer(premiumCustomer).withAmount(100);
    DiscountService service = new DiscountService();
    // Act
    int discountPercentage = service.calculateDiscount(order);
    // Assert
    assertThat(discountPercentage).isEqualTo(15);
}
Naming Convention
✅ Standard Obbligatorio
Pattern: should[ExpectedBehavior]_when[Condition]

Perché è Importante
Il nome del test è la prima cosa che vedi quando fallisce.  Un buon nome ti dice esattamente cosa è rotto senza aprire il codice. 

Pattern Standard


should[ComportamentoAtteso]_when[Condizione]
Esempi
✅ Nome Corretto

❌ Nome Errato

Problema

shouldReturnEmpty_whenCartHasNoItems 

testCart 

Non descrittivo 

shouldThrowValidationException_whenEmailIsInvalid 

test1 

Incomprensibile 

shouldApplyVAT_whenCountryIsItaly 

vatTest 

Troppo generico 

shouldSendConfirmationEmail_whenOrderIsCompleted 

emailWorks 

Non specifica il comportamento 

shouldReturnZero_whenAmountIsNegative 

testNegativeAmount 

Non dice cosa ci aspettiamo 

shouldReturnNull_whenUserNotFound 

findUserTest 

Non specifica lo scenario 

Varianti Accettate per Linguaggio
Linguaggio

Pattern

Esempio

Java/Kotlin 

camelCase con underscore 

shouldReturn_when 

C# 

PascalCase con underscore 

ShouldReturn_WhenCondition 

JavaScript/TypeScript 

Stringa descrittiva 

'should return X when Y' 

Python 

snake_case 

test_should_return_when_condition 

Test Parametrizzati
Per test parametrizzati, includi il parametro nel nome:



@ParameterizedTest(name = "age {0} should return eligibility {1}")
@CsvSource({"17, false", "18, true", "65, true", "66, false"})
void shouldValidateAgeEligibility(int age, boolean expected) {
    assertThat(validator.isEligible(age)).isEqualTo(expected);
}
 

Isolamento delle Dipendenze
La Regola d'Oro
📌 Principio Fondamentale
"Mai testare codice che non controlli."

Quando il tuo codice interagisce con risorse esterne (database, API, filesystem, servizi terzi), stai introducendo: 

❌ Non determinismo: Il risultato può variare

❌ Lentezza: Operazioni I/O rallentano i test

❌ Fragilità: Dipendenza da disponibilità esterna

❌ Complessità: Setup e teardown complessi

La soluzione è sostituire queste dipendenze con oggetti controllati durante i test.

Le 4 (+ 1) Tecniche di Sostituzione
Dummy (Riempie parametri)

Stub (Fornisce risposte predefinite)

Mock (Verifica interazioni)

Fake (Implementa Logica semplificata)

(+ 1) Spy (Wrapper su oggetto reale che traccia le chiamate)

1. DUMMY Object
Cos'è
Un oggetto che riempie un parametro ma non viene mai realmente utilizzato nel test.  Serve solo a soddisfare la firma del metodo.

Quando Usarlo
Il metodo richiede un parametro che non influenza il test

Vuoi rendere esplicito che quel parametro è irrilevante

Esempio


// ═══════════════════════════════════════════════════════════════
// SCENARIO: Testare la validazione dell'ordine
// Il logger è richiesto ma non influenza la validazione
// ═══════════════════════════════════════════════════════════════
public class OrderValidator {
    private final Logger logger;
    public OrderValidator(Logger logger) {
        this. logger = logger;
    }
    public ValidationResult validate(Order order) {
        if (order. getAmount() <= 0) {
            logger.warn("Invalid amount: {}", order. getAmount());
            return ValidationResult.invalid("Amount must be positive");
        }
        return ValidationResult.valid();
    }
}
// ═══════════════════════════════════════════════════════════════
// TEST con DUMMY
// ═══════════════════════════════════════════════════════════════
@Test
void shouldRejectOrder_whenAmountIsNegative() {
    // Arrange
    Logger dummyLogger = mock(Logger.class); // DUMMY:  non ci interessa cosa fa
    OrderValidator validator = new OrderValidator(dummyLogger);
    Order order = new Order(-100);
    // Act
    ValidationResult result = validator.validate(order);
    // Assert
    assertThat(result. isValid()).isFalse();
    assertThat(result.getMessage()).contains("Amount must be positive");
    // NON verifichiamo il logger - è un DUMMY
}
Caratteristiche
Aspetto

DUMMY

Scopo 

Soddisfare la firma del metodo 

Comportamento 

Nessuno (non viene usato) 

Verifica 

Nessuna 

Complessità 

Minima 

2. STUB
Cos'è
Un oggetto che restituisce risposte predefinite alle chiamate. Non ha logica, solo valori di ritorno configurati.

Quando Usarlo
Devi controllare cosa riceve il codice sotto test

Vuoi simulare diversi scenari (successo, errore, dati specifici)

Non ti interessa verificare SE il metodo è stato chiamato

Esempio


// ═══════════════════════════════════════════════════════════════
// SCENARIO: Testare il calcolo del prezzo con sconto
// Abbiamo bisogno di controllare quale sconto viene restituito
// ═══════════════════════════════════════════════════════════════
public class PricingService {
    private final DiscountRepository discountRepository;
    public Money calculateFinalPrice(Order order) {
        Discount discount = discountRepository.findByCustomerType(
            order.getCustomer().getType()
        );
        Money basePrice = order.getTotal();
        Money discountAmount = basePrice.multiply(discount.getPercentage() / 100.0);
        return basePrice. subtract(discountAmount);
    }
}
// ═══════════════════════════════════════════════════════════════
// TEST con STUB
// ═══════════════════════════════════════════════════════════════
@Test
void shouldApply20PercentDiscount_whenCustomerIsPremium() {
    // Arrange
    DiscountRepository stubRepository = mock(DiscountRepository.class);
    // STUB: Configuriamo la risposta predefinita
    when(stubRepository.findByCustomerType(CustomerType.PREMIUM))
        .thenReturn(new Discount(20)); // 20% di sconto
    PricingService service = new PricingService(stubRepository);
    Order order = OrderFactory.withPremiumCustomer().withTotal(Money.of(100));
    // Act
    Money finalPrice = service.calculateFinalPrice(order);
    // Assert
    assertThat(finalPrice).isEqualTo(Money.of(80)); // 100 - 20% = 80
}
@Test
void shouldApplyNoDiscount_whenCustomerIsStandard() {
    // Arrange
    DiscountRepository stubRepository = mock(DiscountRepository. class);
    // STUB:  Scenario diverso - nessuno sconto
    when(stubRepository.findByCustomerType(CustomerType.STANDARD))
        .thenReturn(new Discount(0)); // 0% di sconto
    PricingService service = new PricingService(stubRepository);
    Order order = OrderFactory.withStandardCustomer().withTotal(Money.of(100));
    // Act
    Money finalPrice = service.calculateFinalPrice(order);
    // Assert
    assertThat(finalPrice).isEqualTo(Money.of(100)); // Prezzo invariato
}
@Test
void shouldHandleMissingDiscount_whenDiscountNotFound() {
    // Arrange
    DiscountRepository stubRepository = mock(DiscountRepository.class);
    // STUB:  Simula scenario di errore
    when(stubRepository.findByCustomerType(any()))
        .thenReturn(null); // Sconto non trovato
    PricingService service = new PricingService(stubRepository);
    Order order = OrderFactory. standard();
    // Act & Assert
    assertThatThrownBy(() -> service.calculateFinalPrice(order))
        .isInstanceOf(DiscountNotFoundException.class);
}
Pattern Comuni per STUB


// ═══════════════════════════════════════════════════════════════
// PATTERN:  Stub con valori diversi per input diversi
// ═══════════════════════════════════════════════════════════════
when(repository.findById(1L)).thenReturn(Optional.of(customer1));
when(repository.findById(2L)).thenReturn(Optional.of(customer2));
when(repository.findById(999L)).thenReturn(Optional.empty());
// ═══════════════════════════════════════════════════════════════
// PATTERN: Stub che lancia eccezione
// ═══════════════════════════════════════════════════════════════
when(paymentGateway.charge(any()))
    .thenThrow(new PaymentException("Connection timeout"));
// ═══════════════════════════════════════════════════════════════
// PATTERN: Stub con risposta dinamica (Answer)
// ═══════════════════════════════════════════════════════════════
when(repository.save(any(Order.class)))
    .thenAnswer(invocation -> {
        Order order = invocation.getArgument(0);
        order.setId(UUID.randomUUID()); // Simula generazione ID
        return order;
    });
// ═══════════════════════════════════════════════════════════════
// PATTERN:  Stub con chiamate consecutive
// ═══════════════════════════════════════════════════════════════
when(service.getStatus())
    .thenReturn("PENDING")   // Prima chiamata
    .thenReturn("PROCESSING") // Seconda chiamata
    .thenReturn("COMPLETED"); // Terza chiamata e successive
Caratteristiche
Aspetto

STUB

Scopo 

Fornire dati di input controllati 

Comportamento 

Risposte predefinite (configurate con when().thenReturn()) 

Verifica 

Nessuna (non usiamo verify()) 

Complessità 

Bassa 

3. MOCK
Cos'è
Un oggetto che verifica le interazioni:  controlla CHE un metodo sia stato chiamato, CON quali parametri, QUANTE volte. 

Quando Usarlo
Vuoi verificare che il codice comunichi correttamente con le dipendenze

Il risultato importante è l'effetto collaterale (side effect), non il valore di ritorno

Esempi: invio email, salvataggio su DB, chiamata ad API esterna, logging

Esempio


// ═══════════════════════════════════════════════════════════════
// SCENARIO: Verificare che venga inviata una notifica email
// Non ci interessa cosa restituisce, ma CHE venga chiamato
// ═══════════════════════════════════════════════════════════════
public class OrderService {
    private final OrderRepository orderRepository;
    private final NotificationService notificationService;
    private final PaymentGateway paymentGateway;
    public OrderResult processOrder(Order order) {
        // 1. Processa il pagamento
        PaymentResult payment = paymentGateway.charge(order. getTotal());
        if (! payment.isSuccessful()) {
            return OrderResult.failed(payment.getErrorMessage());
        }
        // 2. Salva l'ordine
        order.markAsPaid();
        orderRepository.save(order);
        // 3. Invia notifica (SIDE EFFECT che vogliamo verificare)
        notificationService.sendOrderConfirmation(
            order.getCustomerEmail(),
            order.getId()
        );
        return OrderResult.success(order. getId());
    }
}
// ═══════════════════════════════════════════════════════════════
// TEST con MOCK
// ═══════════════════════════════════════════════════════════════
@ExtendWith(MockitoExtension.class)
class OrderServiceTest {
    @Mock
    private OrderRepository orderRepository;
    @Mock
    private NotificationService notificationService; // MOCK: verificheremo le chiamate
    @Mock
    private PaymentGateway paymentGateway;
    @InjectMocks
    private OrderService orderService;
    @Test
    void shouldSendConfirmationEmail_whenOrderIsProcessedSuccessfully() {
        // Arrange
        Order order = OrderFactory.pending()
            .withCustomerEmail("customer@example.com")
            .withId("ORD-123");
        // STUB per il pagamento (ci serve il valore di ritorno)
        when(paymentGateway. charge(any())).thenReturn(PaymentResult.success());
        // Act
        OrderResult result = orderService.processOrder(order);
        // Assert - Verifichiamo il risultato
        assertThat(result. isSuccessful()).isTrue();
        // MOCK VERIFICATION - Verifichiamo l'interazione
        verify(notificationService).sendOrderConfirmation(
            eq("customer@example. com"),  // Parametro esatto
            eq("ORD-123")                 // Parametro esatto
        );
    }
    @Test
    void shouldNotSendEmail_whenPaymentFails() {
        // Arrange
        Order order = OrderFactory.pending();
        when(paymentGateway.charge(any()))
            .thenReturn(PaymentResult.failed("Card declined"));
        // Act
        OrderResult result = orderService.processOrder(order);
        // Assert
        assertThat(result.isSuccessful()).isFalse();
        // MOCK VERIFICATION - Verifichiamo che NON sia stato chiamato
        verify(notificationService, never()).sendOrderConfirmation(any(), any());
        verify(orderRepository, never()).save(any());
    }
    @Test
    void shouldSaveOrderBeforeSendingNotification() {
        // Arrange
        Order order = OrderFactory.pending();
        when(paymentGateway.charge(any())).thenReturn(PaymentResult.success());
        // Act
        orderService.processOrder(order);
        // MOCK VERIFICATION - Verifichiamo l'ORDINE delle chiamate
        InOrder inOrder = inOrder(orderRepository, notificationService);
        inOrder.verify(orderRepository).save(order);           // Prima salva
        inOrder. verify(notificationService).sendOrderConfirmation(any(), any()); // Poi notifica
    }
}
Pattern Comuni per MOCK Verification


// ═══════════════════════════════════════════════════════════════
// PATTERN:  Verifica chiamata con parametri esatti
// ═══════════════════════════════════════════════════════════════
verify(emailService).send("to@example.com", "Subject", "Body");
// ═══════════════════════════════════════════════════════════════
// PATTERN:  Verifica con matcher
// ═══════════════════════════════════════════════════════════════
verify(emailService).send(
    eq("to@example. com"),
    contains("Order Confirmation"),  // Contiene questa stringa
    any()                            // Qualsiasi valore
);
// ═══════════════════════════════════════════════════════════════
// PATTERN: Verifica numero di chiamate
// ═══════════════════════════════════════════════════════════════
verify(service, times(1)).process(any());   // Esattamente 1 volta
verify(service, times(3)).retry(any());     // Esattamente 3 volte
verify(service, atLeast(2)).log(any());     // Almeno 2 volte
verify(service, atMost(5)).attempt(any());  // Al massimo 5 volte
verify(service, never()).forbidden(any());  // Mai chiamato
// ═══════════════════════════════════════════════════════════════
// PATTERN:  Verifica nessuna interazione
// ═══════════════════════════════════════════════════════════════
verifyNoInteractions(emailService);          // Nessuna chiamata
verifyNoMoreInteractions(repository);        // Nessuna chiamata oltre quelle verificate
// ═══════════════════════════════════════════════════════════════
// PATTERN:  Cattura argomenti per verifica complessa
// ═══════════════════════════════════════════════════════════════
ArgumentCaptor<Order> orderCaptor = ArgumentCaptor.forClass(Order.class);
verify(repository).save(orderCaptor. capture());
Order savedOrder = orderCaptor.getValue();
assertThat(savedOrder.getStatus()).isEqualTo(OrderStatus.PAID);
assertThat(savedOrder.getPaidAt()).isNotNull();
// ═══════════════════════════════════════════════════════════════
// PATTERN:  Verifica ordine delle chiamate
// ═══════════════════════════════════════════════════════════════
InOrder inOrder = inOrder(validator, repository, notifier);
inOrder.verify(validator).validate(any());
inOrder.verify(repository).save(any());
inOrder.verify(notifier).notify(any());
Caratteristiche
Aspetto

MOCK

Scopo 

Verificare interazioni e comportamento 

Comportamento 

Può combinare stub + verification 

Verifica 

verify() per controllare chiamate 

Complessità 

Media 

4. FAKE
Cos'è
Un'implementazione funzionante ma semplificata di una dipendenza.  Ha logica reale, ma ottimizzata per i test (es. in-memory invece di database reale).

Quando Usarlo
La dipendenza ha logica complessa che vuoi preservare

Stub/Mock diventerebbero troppo complicati da configurare

Vuoi testare interazioni multiple con la stessa dipendenza

Esempi: InMemoryRepository, FakeEmailService che salva in lista

Esempio


// ═══════════════════════════════════════════════════════════════
// SCENARIO: Testare un servizio che fa multiple operazioni sul repository
// Usare stub sarebbe troppo verboso e fragile
// ═══════════════════════════════════════════════════════════════
// INTERFACCIA REALE
public interface OrderRepository {
    Order save(Order order);
    Optional<Order> findById(String id);
    List<Order> findByCustomerId(String customerId);
    void delete(String id);
    boolean exists(String id);
}
// IMPLEMENTAZIONE REALE (produzione) - usa database
@Repository
public class JpaOrderRepository implements OrderRepository {
    // Implementazione con JPA/Hibernate
}
// ═══════════════════════════════════════════════════════════════
// FAKE IMPLEMENTATION (test) - usa memoria
// ═══════════════════════════════════════════════════════════════
public class FakeOrderRepository implements OrderRepository {
    private final Map<String, Order> storage = new HashMap<>();
    @Override
    public Order save(Order order) {
        if (order.getId() == null) {
            order.setId(UUID.randomUUID().toString());
        }
        storage. put(order.getId(), order);
        return order;
    }
    @Override
    public Optional<Order> findById(String id) {
        return Optional.ofNullable(storage.get(id));
    }
    @Override
    public List<Order> findByCustomerId(String customerId) {
        return storage.values().stream()
            .filter(order -> order.getCustomerId().equals(customerId))
            .collect(Collectors.toList());
    }
    @Override
    public void delete(String id) {
        storage.remove(id);
    }
    @Override
    public boolean exists(String id) {
        return storage.containsKey(id);
    }
    // Metodi helper per i test
    public void clear() {
        storage.clear();
    }
    public int count() {
        return storage.size();
    }
}
// ═══════════════════════════════════════════════════════════════
// TEST con FAKE
// ═══════════════════════════════════════════════════════════════
class OrderManagementServiceTest {
    private FakeOrderRepository fakeRepository;
    private OrderManagementService service;
    @BeforeEach
    void setUp() {
        fakeRepository = new FakeOrderRepository();
        service = new OrderManagementService(fakeRepository);
    }
    @Test
    void shouldCreateAndRetrieveOrder() {
        // Arrange
        Order newOrder = OrderFactory. pending();
        // Act
        Order savedOrder = service.createOrder(newOrder);
        Order retrievedOrder = service.getOrder(savedOrder. getId());
        // Assert - Il FAKE mantiene lo stato tra le chiamate
        assertThat(retrievedOrder).isNotNull();
        assertThat(retrievedOrder.getId()).isEqualTo(savedOrder.getId());
    }
    @Test
    void shouldFindAllOrdersForCustomer() {
        // Arrange - Creiamo più ordini per lo stesso cliente
        String customerId = "CUST-001";
        service.createOrder(OrderFactory.forCustomer(customerId));
        service.createOrder(OrderFactory.forCustomer(customerId));
        service.createOrder(OrderFactory.forCustomer("CUST-002")); // Altro cliente
        // Act
        List<Order> customerOrders = service. getOrdersForCustomer(customerId);
        // Assert
        assertThat(customerOrders).hasSize(2);
        assertThat(customerOrders)
            .allMatch(order -> order.getCustomerId().equals(customerId));
    }
    @Test
    void shouldUpdateExistingOrder() {
        // Arrange
        Order order = service.createOrder(OrderFactory.pending());
        String orderId = order.getId();
        // Act
        service.updateOrderStatus(orderId, OrderStatus.SHIPPED);
        Order updatedOrder = service. getOrder(orderId);
        // Assert - Il FAKE riflette l'aggiornamento
        assertThat(updatedOrder. getStatus()).isEqualTo(OrderStatus.SHIPPED);
    }
    @Test
    void shouldDeleteOrder() {
        // Arrange
        Order order = service.createOrder(OrderFactory. pending());
        String orderId = order. getId();
        assertThat(fakeRepository.exists(orderId)).isTrue();
        // Act
        service.cancelOrder(orderId);
        // Assert
        assertThat(fakeRepository.exists(orderId)).isFalse();
    }
}
Altri Esempi di FAKE


// ═══════════════════════════════════════════════════════════════
// FAKE: Email Service che cattura i messaggi
// ═══════════════════════════════════════════════════════════════
public class FakeEmailService implements EmailService {
    private final List<EmailMessage> sentEmails = new ArrayList<>();
    @Override
    public void send(String to, String subject, String body) {
        sentEmails.add(new EmailMessage(to, subject, body, Instant.now()));
    }
    // Helper per i test
    public List<EmailMessage> getSentEmails() {
        return Collections.unmodifiableList(sentEmails);
    }
    public boolean wasEmailSentTo(String email) {
        return sentEmails.stream()
            .anyMatch(msg -> msg. getTo().equals(email));
    }
    public EmailMessage getLastEmail() {
        return sentEmails.isEmpty() ? null : sentEmails.get(sentEmails.size() - 1);
    }
    public void clear() {
        sentEmails.clear();
    }
}
// ═══════════════════════════════════════════════════════════════
// FAKE:  Clock per controllare il tempo
// ═══════════════════════════════════════════════════════════════
public class FakeClock implements Clock {
    private Instant currentTime;
    public FakeClock(Instant startTime) {
        this.currentTime = startTime;
    }
    public static FakeClock at(String isoDateTime) {
        return new FakeClock(Instant.parse(isoDateTime));
    }
    @Override
    public Instant now() {
        return currentTime;
    }
    @Override
    public LocalDate today() {
        return currentTime.atZone(ZoneOffset.UTC).toLocalDate();
    }
    // Helper per i test
    public void advance(Duration duration) {
        currentTime = currentTime.plus(duration);
    }
    public void advanceDays(int days) {
        advance(Duration.ofDays(days));
    }
    public void setTime(Instant newTime) {
        currentTime = newTime;
    }
}
// Uso nel test
@Test
void shouldExpireToken_after24Hours() {
    // Arrange
    FakeClock clock = FakeClock.at("2025-01-15T10:00:00Z");
    TokenService tokenService = new TokenService(clock);
    Token token = tokenService. generateToken(user);
    assertThat(token. isExpired()).isFalse();
    // Act - Avanziamo il tempo di 25 ore
    clock.advanceDays(1);
    clock.advance(Duration.ofHours(1));
    // Assert
    assertThat(token.isExpired()).isTrue();
}
// ═══════════════════════════════════════════════════════════════
// FAKE: Event Publisher che cattura gli eventi
// ═══════════════════════════════════════════════════════════════
public class FakeEventPublisher implements EventPublisher {
    private final List<DomainEvent> publishedEvents = new ArrayList<>();
    @Override
    public void publish(DomainEvent event) {
        publishedEvents.add(event);
    }
    public <T extends DomainEvent> List<T> getEventsOfType(Class<T> eventType) {
        return publishedEvents.stream()
            .filter(eventType::isInstance)
            .map(eventType::cast)
            .collect(Collectors.toList());
    }
    public boolean hasPublished(Class<? extends DomainEvent> eventType) {
        return publishedEvents.stream().anyMatch(eventType::isInstance);
    }
}
Caratteristiche
Aspetto

FAKE

Scopo 

Fornire implementazione funzionante semplificata 

Comportamento 

Logica reale, storage in memoria 

Verifica 

Tramite stato o metodi helper 

Complessità 

Alta (devi implementarlo) 

5. SPY
Cos'è
Un wrapper attorno a un oggetto reale che traccia le chiamate mantenendo il comportamento originale.  È un ibrido:  oggetto reale + capacità di verifica.

Quando Usarlo
Vuoi usare l'implementazione reale MA verificare alcune interazioni

Vuoi fare override di ALCUNI metodi mantenendo gli altri reali

Per testare codice legacy dove non puoi iniettare mock facilmente

⚠️ Usare con cautela: spesso indica design migliorabile

Esempio


// ═══════════════════════════════════════════════════════════════
// SCENARIO: Testare una classe che usa un collaboratore reale
// ma vogliamo verificare che certi metodi siano chiamati
// ═══════════════════════════════════════════════════════════════
public class ReportGenerator {
    public Report generate(Data data) {
        Report report = new Report();
        report.setHeader(createHeader(data));
        report.setBody(createBody(data));
        report.setFooter(createFooter());
        return report;
    }
    protected String createHeader(Data data) {
        return "Report for:  " + data.getTitle();
    }
    protected String createBody(Data data) {
        // Logica complessa di formattazione
        return formatData(data);
    }
    protected String createFooter() {
        return "Generated at: " + LocalDateTime.now();
    }
    private String formatData(Data data) {
        // Implementazione reale
        return data.toString();
    }
}
// ═══════════════════════════════════════════════════════════════
// TEST con SPY
// ═══════════════════════════════════════════════════════════════
@Test
void shouldCallAllSections_whenGeneratingReport() {
    // Arrange - SPY su oggetto reale
    ReportGenerator generator = spy(new ReportGenerator());
    Data data = new Data("Sales Q4");
    // Act
    Report report = generator.generate(data);
    // Assert - Verifichiamo che i metodi siano stati chiamati
    verify(generator).createHeader(data);
    verify(generator).createBody(data);
    verify(generator).createFooter();
    // Il report è stato generato con l'implementazione REALE
    assertThat(report.getHeader()).contains("Sales Q4");
}
@Test
void shouldUseCustomFooter_whenOverridden() {
    // Arrange - SPY con override parziale
    ReportGenerator generator = spy(new ReportGenerator());
    // Override SOLO del footer, il resto rimane reale
    doReturn("Custom Footer").when(generator).createFooter();
    Data data = new Data("Sales Q4");
    // Act
    Report report = generator.generate(data);
    // Assert
    assertThat(report.getHeader()).contains("Sales Q4"); // Implementazione reale
    assertThat(report.getFooter()).isEqualTo("Custom Footer"); // Override
}
Pattern Comuni per SPY


// ═══════════════════════════════════════════════════════════════
// PATTERN: Spy con override di un metodo
// ═══════════════════════════════════════════════════════════════
List<String> spyList = spy(new ArrayList<>());
// Override di un metodo specifico
doReturn(100).when(spyList).size(); // size() restituisce sempre 100
spyList.add("one");
spyList.add("two");
assertThat(spyList. size()).isEqualTo(100);  // Override
assertThat(spyList.get(0)).isEqualTo("one"); // Comportamento reale
// ═══════════════════════════════════════════════════════════════
// PATTERN: Spy per verificare chiamate su oggetto reale
// ═══════════════════════════════════════════════════════════════
UserService realService = new UserServiceImpl(realRepository);
UserService spyService = spy(realService);
spyService.createUser(userData);
// Verifica che il metodo sia stato chiamato
verify(spyService).createUser(userData);
// ═══════════════════════════════════════════════════════════════
// PATTERN: Spy per evitare side effect su un metodo
// ═══════════════════════════════════════════════════════════════
NotificationService service = spy(new NotificationServiceImpl());
// Evita l'invio reale di email
doNothing().when(service).sendEmail(any());
service.processNotification(notification);
verify(service).sendEmail(notification. getEmail());
⚠️ Attenzione con SPY


// ═══════════════════════════════════════════════════════════════
// ATTENZIONE: quando usi when().thenReturn() su un spy,
// il metodo reale viene PRIMA chiamato! 
// ═══════════════════════════════════════════════════════════════
List<String> spyList = spy(new ArrayList<>());
// ❌ SBAGLIATO:  chiama get(0) su lista vuota → IndexOutOfBoundsException
when(spyList. get(0)).thenReturn("element");
// ✅ CORRETTO: usa doReturn().when() per spy
doReturn("element").when(spyList).get(0);
Caratteristiche
Aspetto

SPY

Scopo 

Osservare oggetto reale + override selettivo 

Comportamento 

Reale, a meno di override specifici 

Verifica 

verify() come i mock 

Complessità 

Media-Alta 

Rischio 

Può indicare design da migliorare 

Tabella Comparativa Completa
Aspetto

DUMMY

STUB

MOCK

FAKE

SPY

Scopo principale    

Riempire parametri 

  Fornire dati    

Verificare interazioni 

Logica semplificata  

 Osservare reale   

Ha comportamento?

       ❌ No        

  ⚡ Configurato   

    ⚡ Configurato      

✅ Reale semplificato 

      ✅ Reale       

Verifica chiamate?

       ❌ No        

      ❌ No        

         ✅ Sì          

  ❌ Indirettamente   

       ✅ Sì         

Usa when()?       

        ❌          

        ✅         

          ✅            

         ❌           

 ⚠️ Con doReturn  

Usa verify()?     

        ❌          

        ❌         

          ✅            

         ❌           

         ✅          

Effort creazione    

      Minimo       

      Basso       

        Basso          

        Alto         

       Basso        

Manutenzione        

     Nessuna       

      Bassa       

        Media          

        Alta         

       Media        

Quando preferire    

Param inutilizzati 

Input controllati 

     Side effects      

  Stato complesso    

Legacy/osservazione 

Decision Tree
 

Esempio Completo:  Tutte le Tecniche Insieme


/**
 * Test che mostra l'uso combinato di tutte le tecniche
 */
@ExtendWith(MockitoExtension.class)
class OrderProcessingServiceTest {
    // FAKE: Repository con stato persistente tra chiamate
    private FakeOrderRepository fakeOrderRepository;
    // FAKE: Clock controllabile
    private FakeClock fakeClock;
    // MOCK: Verificheremo le interazioni
    @Mock
    private NotificationService notificationService;
    // STUB:  Fornirà risposte predefinite
    @Mock
    private PaymentGateway paymentGateway;
    // DUMMY: Richiesto ma non usato in questi test
    @Mock
    private Logger logger;
    private OrderProcessingService service;
    @BeforeEach
    void setUp() {
        fakeOrderRepository = new FakeOrderRepository();
        fakeClock = FakeClock.at("2025-01-15T10:00:00Z");
        service = new OrderProcessingService(
            fakeOrderRepository,      // FAKE
            paymentGateway,           // STUB
            notificationService,      // MOCK
            fakeClock,                // FAKE
            logger                    // DUMMY
        );
    }
    @Test
    void shouldProcessOrderSuccessfully() {
        // Arrange
        Order order = OrderFactory.pending();
        // STUB: Configura risposta del payment gateway
        when(paymentGateway.charge(order. getTotal()))
            .thenReturn(PaymentResult.success("TXN-123"));
        // Act
        OrderResult result = service.processOrder(order);
        // Assert - Risultato
        assertThat(result.isSuccessful()).isTrue();
        // Assert - FAKE repository ha salvato l'ordine
        Order savedOrder = fakeOrderRepository.findById(order.getId()).orElseThrow();
        assertThat(savedOrder.getStatus()).isEqualTo(OrderStatus.PAID);
        assertThat(savedOrder.getPaidAt()).isEqualTo(fakeClock.now());
        // Assert - MOCK notification è stato chiamato correttamente
        verify(notificationService).sendOrderConfirmation(
            eq(order. getCustomerEmail()),
            eq(order.getId()),
            eq("TXN-123")
        );
        // DUMMY logger - non verifichiamo nulla, non ci interessa
    }
    @Test
    void shouldExpireUnpaidOrders_after24Hours() {
        // Arrange - Crea ordine pending
        Order order = service.createOrder(OrderFactory.pending());
        assertThat(order. getStatus()).isEqualTo(OrderStatus.PENDING);
        // Act - FAKE clock:  avanziamo di 25 ore
        fakeClock.advance(Duration.ofHours(25));
        service.expireOldOrders();
        // Assert - FAKE repository riflette il cambiamento
        Order expiredOrder = fakeOrderRepository.findById(order.getId()).orElseThrow();
        assertThat(expiredOrder.getStatus()).isEqualTo(OrderStatus.EXPIRED);
        // MOCK:  Notifica di scadenza inviata
        verify(notificationService).sendOrderExpiredNotification(
            order.getCustomerEmail(),
            order. getId()
        );
    }
}
Quando NON Usare Test Double
Non tutte le dipendenze devono essere sostituite: 

✅ Usa l'oggetto REALE

❌ Sostituisci con Test Double

Value Objects (Money, Email, etc.) 

Database                      

Collezioni standard (List, Map)    

API HTTP esterne              

Utility pure (StringUtils, Math)   

File System                   

Builder/Factory di test            

Message Queue                 

Domain Model semplice              

Email/SMS Service             

Formatter/Parser                   

Clock/Time                    

Validatori puri                    

Generatori random             

Best Practices Finali
Preferisci STUB a MOCK quando possibile - i mock rendono i test più fragili

Usa FAKE per dipendenze stateful - più realistico di configurare mille stub

SPY è un code smell - spesso indica che il codice ha bisogno di refactoring

Un mock dovrebbe verificare UN comportamento - non verificare tutto

Non mockare quello che non possiedi - wrappa le librerie esterne

Se il setup è troppo complesso, probabilmente il codice fa troppo

Il Ciclo di Vita di un Test
Ogni unit test segue un flusso preciso.  I metodi che utilizziamo si dividono in 5 categorie in base al momento e allo scopo per cui vengono usati:  

Le 5 Categorie di Metodi
Fase

Categoria

Scopo

Quando si Usa (AAA)

Esempio Tipico

FASE 1: SETUP

Creazione Mock 

Creare oggetti finti che sostituiscono le dipendenze reali 

ARRANGE

mock(), @Mock 

Stubbing 

Configurare cosa restituiscono i mock quando vengono chiamati 

when().thenReturn() 

FASE 2: ESECUZIONE

Esecuzione 

Chiamare il codice da testare 

ACT

result = service.process() 

FASE 3: VERIFICA

Assertions 

Verificare che i valori siano quelli attesi 

ASSERT

assertThat().isEqualTo() 

Verification 

Verificare che certi metodi siano stati chiamati 

verify() 

Categoria 1: Creazione Mock
Cos'è e Perché Serve
Un mock è un oggetto finto che sostituisce una dipendenza reale (database, API, servizio esterno) durante i test. Serve a:  

🔒 Isolare il codice sotto test dalle dipendenze esterne

⚡ Velocizzare i test (niente I/O reale)

🎛️ Controllare esattamente cosa riceve il codice sotto test

🔄 Rendere ripetibili i test (niente dipendenza da stato esterno)

Tipi di Oggetti Finti
Tipo

Descrizione

Uso Principale

Mock 

Oggetto vuoto che registra le chiamate ricevute  

Verificare interazioni            

Stub 

Mock configurato per restituire valori specifici 

Fornire dati di input             

Spy  

Wrapper su oggetto reale che traccia le chiamate 

Osservare senza modificare        

Fake 

Implementazione semplificata funzionante         

Logica complessa (es. InMemoryDB) 

Metodi per Linguaggio
Scopo

Java (Mockito)

C# (NSubstitute)

JS/TS (Jest)

Python

Creare mock    

mock(Class. class) 

Substitute.For<T>()        

jest.fn()    

Mock()          

Annotazione    

@Mock              





@patch          

Creare spy     

spy(object)        

Substitute.ForPartsOf<T>() 

jest.spyOn() 

Mock(wraps=obj) 

Iniettare mock 

@InjectMocks       

Manuale                      

Manuale        

Manuale           

Categoria 2: Stubbing (Configurazione Risposte)
Cos'è e Perché Serve
Lo stubbing è l'atto di configurare cosa restituisce un mock quando viene chiamato. Serve a: 

📥 Controllare l'input che riceve il codice sotto test

🎭 Simulare scenari diversi (successo, errore, dati specifici)

🧪 Testare edge case difficili da riprodurre con dati reali

Domanda Chiave
"Quando qualcuno chiama questo metodo, cosa deve restituire?"

Tipi di Configurazione
Tipo

Descrizione

Caso d'Uso

Valore fisso 

Restituisce sempre lo stesso valore 

Caso base, happy path 

Valori in sequenza 

Restituisce valori diversi a ogni chiamata 

Simulare cambi di stato 

Eccezione 

Lancia un errore 

Testare gestione errori 

Risposta dinamica 

Calcola la risposta in base all'input 

Logica condizionale 

Void 

Configura metodi che non restituiscono nulla 

Side effects 

Metodi per Linguaggio
Scopo

Java (Mockito)

C# (NSubstitute)

JS/TS (Jest)

Python

Ritorna valore 

when(m. method()).thenReturn(val) 

m.Method().Returns(val) 

m.mockReturnValue(val) 

m.method.return_value = val 

Ritorna sequenza 

when().thenReturn(v1, v2, v3) 

m.Method().Returns(v1, v2) 

m.mockReturnValueOnce(v1) 

m.side_effect = [v1, v2] 

Lancia eccezione 

when().thenThrow(ex) 

m.Method().Throws(ex) 

m.mockImplementation(() => { throw ex }) 

m.side_effect = Exception() 

Risposta dinamica 

when().thenAnswer(inv -> ...) 

m.Method().Returns(x => ...) 

m.mockImplementation(arg => ...) 

m.side_effect = lambda x: ...  

Metodo void 

doNothing().when(m).method() 

Default 

Default 

Default 

Regola Importante:  when() vs doReturn()
Sintassi

Quando Usarla

when(mock. method()).thenReturn(value) 

Per la maggior parte dei casi 

doReturn(value).when(mock).method() 

Per spy, per metodi void, per evitare chiamata reale 

Categoria 3: Assertions (Verifica Valori)
Cos'è e Perché Serve
Le assertions sono verifiche che confrontano un valore ottenuto con un valore atteso. Se la verifica fallisce, il test fallisce. 

Domanda Chiave
"Il valore restituito è quello che mi aspettavo?"

Tipi di Assertion
Categoria

Cosa Verifica

Esempi

Uguaglianza 

Due valori sono uguali 

isEqualTo(), toBe() 

Stato 

Null, vuoto, vero/falso 

isNull(), isEmpty(), isTrue() 

Confronto 

Maggiore, minore, range 

isGreaterThan(), isBetween() 

Stringhe 

Contiene, inizia, pattern 

contains(), startsWith(), matches() 

Collezioni 

Dimensione, elementi 

hasSize(), contains(), containsExactly() 

Eccezioni 

Tipo e messaggio errore 

assertThrows(), assertThatThrownBy() 

Oggetti 

Tipo, proprietà 

isInstanceOf(), hasFieldOrProperty() 

Stili di Assertion
Stile

Libreria

Esempio

Pro

Classico 

JUnit, pytest 

assertEquals(expected, actual) 

Semplice 

Fluent 

AssertJ, FluentAssertions 

assertThat(actual).isEqualTo(expected) 

Leggibile, autocomplete 

BDD 

Jest, Chai 

expect(actual).toBe(expected) 

Naturale 

Metodi per Linguaggio
Scopo

Java (AssertJ)

C# (FluentAssertions)

JS/TS (Jest)

Python (pytest)

Uguale 

assertThat(a).isEqualTo(b) 

a.Should().Be(b) 

expect(a).toBe(b) 

assert a == b 

Non null 

assertThat(x).isNotNull() 

x.Should().NotBeNull() 

expect(x).not.toBeNull() 

assert x is not None 

Contiene 

assertThat(s).contains("x") 

s.Should().Contain("x") 

expect(s).toContain("x") 

assert "x" in s 

Eccezione 

assertThatThrownBy(() -> ...) 

act. Should().Throw<Ex>() 

expect(() => ...).toThrow() 

pytest.raises(Ex) 

Lista size 

assertThat(l).hasSize(3) 

l.Should().HaveCount(3) 

expect(l).toHaveLength(3) 

assert len(l) == 3 

Categoria 4: Verification (Verifica Interazioni)
Cos'è e Perché Serve
La verification controlla se e come un metodo è stato chiamato su un mock.   È diversa dalle assertions:  

Assertions

Verification

Verificano valori 

Verificano chiamate 

"Il risultato è X?" 

"Hai chiamato il metodo Y?" 

Per metodi che restituiscono qualcosa 

Per side effects (void methods) 

Domanda Chiave
"Il mio codice ha chiamato questo metodo?  Con quali parametri?  Quante volte?"

Quando Usare Verification
Scenario

Perché Serve Verify

Invio email 

Il metodo send() è void, non c'è valore da verificare 

Salvataggio su DB 

Voglio assicurarmi che save() sia stato chiamato 

Log/Audit 

Verificare che eventi siano stati registrati 

Notifiche 

Verificare che il messaggio sia stato inviato 

Ordine operazioni 

Verificare che A sia chiamato prima di B 

Tipi di Verification
Tipo

Cosa Verifica

Esempio

Chiamata semplice 

Il metodo è stato chiamato 

verify(m).method() 

Numero chiamate 

Quante volte è stato chiamato 

verify(m, times(3)).method() 

Mai chiamato 

Il metodo NON è stato chiamato 

verify(m, never()).method() 

Parametri 

CON QUALI argomenti 

verify(m).method(eq("value")) 

Ordine 

In quale sequenza 

InOrder 

Nessuna interazione 

Mock non toccato affatto 

verifyNoInteractions(m) 

Metodi per Linguaggio
Scopo

Java (Mockito)

C# (NSubstitute)

JS/TS (Jest)

Python

Chiamato 

verify(m).method() 

m.Received().Method() 

expect(m).toHaveBeenCalled() 

m.assert_called() 

N volte 

verify(m, times(n)).method() 

m.Received(n).Method() 

expect(m).toHaveBeenCalledTimes(n) 

assert m.call_count == n 

Mai 

verify(m, never()).method() 

m.DidNotReceive().Method() 

expect(m).not.toHaveBeenCalled() 

m.assert_not_called() 

Con parametri 

verify(m).method(eq(x)) 

m. Received().Method(x) 

expect(m).toHaveBeenCalledWith(x) 

m.assert_called_with(x) 

Nessuna interazione 

verifyNoInteractions(m) 

 

expect(m).not.toHaveBeenCalled() 

m.assert_not_called() 

Categoria 5: Argument Matchers
Cos'è e Perché Serve
Gli argument matchers sono pattern flessibili per specificare quali valori ci aspettiamo come parametri.   Invece di valori esatti, possiamo dire "qualsiasi stringa" o "un numero maggiore di 10".

Domanda Chiave
"Non mi interessa il valore esatto, mi basta che soddisfi questa condizione."

Quando Usare Matchers
Situazione

Matcher Utile

Non conosco il valore esatto (es. UUID generato) 

any() 

Mi interessa solo il tipo 

anyString(), any(Order.class) 

Voglio verificare una parte del valore 

contains(), startsWith() 

Voglio una condizione custom 

argThat(x -> x > 100) 

Tipi di Matcher
Categoria

Cosa Matchano

Esempi

Generici 

Qualsiasi valore 

any(), anyString(), anyInt() 

Uguaglianza 

Valore specifico 

eq(value), same(instance) 

Null 

Presenza/assenza 

isNull(), notNull() 

Stringhe 

Pattern testuali 

contains(), startsWith(), matches() 

Custom 

Logica personalizzata 

argThat(predicate) 

Metodi per Linguaggio
Scopo

Java (Mockito)

C# (NSubstitute)

JS/TS (Jest)

Python

Qualsiasi 

any() 

Arg.Any<T>() 

expect. anything() 

unittest.mock. ANY 

Qualsiasi stringa 

anyString() 

Arg.Any<string>() 

expect.any(String) 

ANY 

Uguale a 

eq(value) 

Arg.Is(value) 

Valore diretto 

Valore diretto 

Contiene 

contains("x") 

Lambda 

expect. stringContaining("x") 

Lambda 

Custom 

argThat(x -> ...) 

Arg.Is<T>(x => ...) 

Custom matcher 

Lambda 

Regola Importante (Java/Mockito)
⚠️ Se usi un matcher per un parametro, devi usare matcher per TUTTI i parametri



// ❌ ERRATO:  mix di valore esatto e matcher
verify(service).process("exact", any());
// ✅ CORRETTO: tutti matcher
verify(service).process(eq("exact"), any());
Differenze Chiave:  when() vs verify()
Questa è una delle confusioni più comuni.  Ecco la distinzione netta:  

Aspetto

when() (Stubbing)

verify() (Verification)

Quando si usa 

PRIMA dell'esecuzione 

DOPO l'esecuzione 

Fase del test 

ARRANGE 

ASSERT 

Scopo 

Configurare risposte 

Controllare chiamate 

Domanda 

"Se ti chiamano, cosa rispondi?" 

"Ti hanno chiamato?" 

Focus 

Input al codice sotto test 

Output/comportamento del codice 

Obbligatorio? 

Solo se serve il valore 

Solo per side effects 

Schema Visivo


┌─────────────────────────────────────────────────────────────────┐
│                                                                  │
│    ARRANGE                        ASSERT                        │
│    ───────                        ──────                        │
│                                                                  │
│    when(mock.method())            verify(mock).method()         │
│        . thenReturn(x)                                           │
│            │                              │                      │
│            ▼                              ▼                      │
│    "Quando ti chiamano,           "Sei stato chiamato?"         │
│     rispondi con X"               "Con quali parametri?"        │
│                                   "Quante volte?"               │
│            │                              ▲                      │
│            │                              │                      │
│            └──────────► ACT ─────────────┘                      │
│                     (esecuzione)                                │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
 

Tabella Riassuntiva Completa
Java (Mockito + AssertJ)
Categoria

Metodo

Scopo

Creazione 

mock(Class.class) 

Crea mock programmaticamente 

 

@Mock 

Crea mock con annotazione 

 

@InjectMocks 

Inietta mock nel costruttore 

 

spy(object) 

Crea spy su oggetto reale 

Stubbing 

when(m. method()).thenReturn(val) 

Ritorna valore fisso 

 

when().thenReturn(v1, v2) 

Ritorna valori in sequenza 

 

when().thenThrow(ex) 

Lancia eccezione 

 

when().thenAnswer(inv -> ...) 

Risposta dinamica 

 

doReturn(val).when(m).method() 

Per spy e void 

 

doThrow(ex).when(m).method() 

Eccezione su void 

 

doNothing().when(m).method() 

Void che non fa nulla 

Assertions 

assertThat(x).isEqualTo(y) 

Uguaglianza 

 

assertThat(x).isNotNull() 

Non null 

 

assertThat(x).isTrue() 

Booleano vero 

 

assertThat(list).hasSize(n) 

Dimensione lista 

 

assertThat(list).contains(x) 

Contiene elemento 

 

assertThat(str).contains("x") 

Contiene stringa 

 

assertThatThrownBy(() -> ...) 

Verifica eccezione 

Verification 

verify(m).method() 

Verifica chiamata 

 

verify(m, times(n)).method() 

Verifica N chiamate 

 

verify(m, never()).method() 

Verifica mai chiamato 

 

verify(m).method(eq(x), any()) 

Con parametri specifici 

 

verifyNoInteractions(m) 

Nessuna interazione 

 

InOrder inOrder = inOrder(m1, m2) 

Verifica ordine 

Matchers 

any() 

Qualsiasi valore 

 

anyString(), anyInt() 

Qualsiasi tipo specifico 

 

eq(value) 

Valore esatto 

 

contains("x") 

Stringa contiene 

 

argThat(predicate) 

Condizione custom 

JavaScript/TypeScript (Jest)
Categoria

Metodo

Scopo

Creazione 

jest.fn() 

Crea mock function 

 

jest.spyOn(obj, 'method') 

Crea spy 

 

jest.mock('./module') 

Mocka modulo intero 

Stubbing 

m.mockReturnValue(val) 

Ritorna valore fisso 

 

m.mockReturnValueOnce(val) 

Ritorna valore una volta 

 

m.mockResolvedValue(val) 

Promise resolved 

 

m.mockRejectedValue(err) 

Promise rejected 

 

m.mockImplementation(fn) 

Implementazione custom 

Assertions 

expect(x).toBe(y) 

Uguaglianza stretta 

 

expect(x).toEqual(y) 

Uguaglianza profonda 

 

expect(x).toBeTruthy() 

Truthy 

 

expect(arr).toContain(x) 

Array contiene 

 

expect(arr).toHaveLength(n) 

Lunghezza array 

 

expect(() => fn()).toThrow() 

Verifica eccezione 

Verification 

expect(m).toHaveBeenCalled() 

Chiamato 

 

expect(m).toHaveBeenCalledTimes(n) 

N volte 

 

expect(m).toHaveBeenCalledWith(x) 

Con parametri 

 

expect(m).not.toHaveBeenCalled() 

Mai chiamato 

Matchers 

expect.anything() 

Qualsiasi valore 

 

expect.any(String) 

Qualsiasi tipo 

 

expect.stringContaining("x") 

Stringa contiene 

 

expect.objectContaining({}) 

Oggetto contiene 

Python (pytest + unittest.mock)
Categoria

Metodo

Scopo

Creazione 

Mock() 

Crea mock 

 

Mock(spec=Class) 

Mock con spec 

 

@patch('module.Class') 

Decorator per mock 

 

Mock(wraps=obj) 

Crea spy 

Stubbing 

m.method. return_value = val 

Ritorna valore 

 

m.method.side_effect = [v1, v2] 

Valori in sequenza 

 

m.method.side_effect = Exception() 

Lancia eccezione 

 

m.method.side_effect = lambda x: ...  

Risposta dinamica 

Assertions 

assert x == y 

Uguaglianza 

 

assert x is not None 

Non None 

 

assert item in list 

Contiene 

 

assert len(list) == n 

Lunghezza 

 

with pytest.raises(Ex): 

Verifica eccezione 

Verification 

m.method.assert_called() 

Chiamato 

 

m.method.assert_called_once() 

Chiamato una volta 

 

m.method.assert_called_with(x) 

Con parametri 

 

m.method.assert_not_called() 

Mai chiamato 

 

assert m.method.call_count == n 

Conteggio chiamate 

Matchers 

unittest.mock.ANY 

Qualsiasi valore 

Strategie di copertura e qualità
Test Data Management
Regole Fondamentali
#

Regola

Motivazione

1 

❌ Mai dati di produzione 

Privacy, sicurezza, dimensioni 

2 

❌ Mai dati hardcoded ripetuti 

Manutenibilità 

3 

✅ Usa Factory/Builder 

Centralizzazione, riusabilità 

4 

✅ Dati deterministici 

Riproducibilità 

5 

✅ Dati minimi necessari 

Chiarezza 

Pattern:  Test Data Factory


/**
 * Factory per creare oggetti di test standardizzati. 
 * Centralizza la creazione per facilitare la manutenzione. 
 */
public final class CustomerFactory {
    // Costanti per dati default
    private static final String DEFAULT_EMAIL = "test@example.com";
    private static final String DEFAULT_NAME = "Test Customer";
    // Costruttore privato - utility class
    private CustomerFactory() {}
    /**
     * Cliente standard per test generici.
     * Usa questo come punto di partenza. 
     */
    public static Customer standard() {
        return Customer.builder()
            .id(UUID.fromString("550e8400-e29b-41d4-a716-446655440000"))
            .name(DEFAULT_NAME)
            .email(DEFAULT_EMAIL)
            .type(CustomerType. STANDARD)
            .createdAt(Instant.parse("2025-01-01T00:00:00Z"))
            .build();
    }
    /**
     * Cliente premium con tutti i benefici attivi.
     */
    public static Customer premium() {
        return standard().toBuilder()
            .type(CustomerType. PREMIUM)
            .discountPercentage(15)
            .build();
    }
    /**
     * Cliente con email personalizzata.
     */
    public static Customer withEmail(String email) {
        return standard().toBuilder()
            .email(email)
            .build();
    }
    /**
     * Cliente con dati minimi - per test di validazione.
     */
    public static Customer minimal() {
        return Customer.builder()
            .id(UUID. randomUUID())
            .build();
    }
    /**
     * Cliente invalido - per test negativi.
     */
    public static Customer invalid() {
        return Customer.builder()
            .id(null)
            .email("not-an-email")
            .build();
    }
}
Uso nei Test


@Test
void shouldApplyPremiumDiscount_whenCustomerIsPremium() {
    // Arrange - Factory rende chiaro il tipo di customer
    Customer customer = CustomerFactory.premium();
    Order order = OrderFactory. withCustomer(customer);
    // Act
    Money discount = discountService.calculate(order);
    // Assert
    assertThat(discount. getPercentage()).isEqualTo(15);
}
@Test
void shouldRejectOrder_whenCustomerEmailIsInvalid() {
    // Arrange - Factory per caso negativo
    Customer invalidCustomer = CustomerFactory.invalid();
    // Act & Assert
    assertThrows(ValidationException.class, () -> {
        orderService.createOrder(invalidCustomer, items);
    });
}
Builder Pattern per Dati Complessi


public class OrderTestBuilder {
    private UUID id = UUID.randomUUID();
    private Customer customer = CustomerFactory. standard();
    private List<OrderItem> items = List.of(OrderItemFactory.standard());
    private Money total = Money.of(100, EUR);
    private OrderStatus status = OrderStatus.PENDING;
    public static OrderTestBuilder anOrder() {
        return new OrderTestBuilder();
    }
    public OrderTestBuilder withCustomer(Customer customer) {
        this. customer = customer;
        return this;
    }
    public OrderTestBuilder withTotal(Money total) {
        this.total = total;
        return this;
    }
    public OrderTestBuilder withStatus(OrderStatus status) {
        this. status = status;
        return this;
    }
    public OrderTestBuilder cancelled() {
        this.status = OrderStatus.CANCELLED;
        return this;
    }
    public Order build() {
        return new Order(id, customer, items, total, status);
    }
}
// Uso fluente
Order order = anOrder()
    .withCustomer(CustomerFactory.premium())
    .withTotal(Money.of(500, EUR))
    .build();
Boundary Testing
📌 Principio
Ogni funzione con logica condizionale deve essere testata sui confini (boundary values).

Perché è Importante
I bug si nascondono spesso ai confini: 

Off-by-one errors (< invece di <=)

Null/Empty non gestiti

Overflow/Underflow

Tecnica:  Boundary Value Analysis
Per ogni condizione, testa: 

Valore esattamente al limite (boundary)

Valore appena sotto (below boundary)

Valore appena sopra (above boundary)

Esempio


// Metodo da testare
public class AgeValidator {
    public boolean isEligible(int age) {
        return age >= 18 && age <= 65;
    }
}
Test con Parametri


@ParameterizedTest(name = "age {0} should return eligibility {1}")
@CsvSource({
    // ═══════════════════════════════════════════════
    // LIMITE INFERIORE (18)
    // ═══════════════════════════════════════════════
    "17, false",    // Just below minimum
    "18, true",     // Exactly minimum ← BOUNDARY
    "19, true",     // Just above minimum
    // ═══════════════════════════════════════════════
    // LIMITE SUPERIORE (65)
    // ═══════════════════════════════════════════════
    "64, true",     // Just below maximum
    "65, true",     // Exactly maximum ← BOUNDARY
    "66, false",    // Just above maximum
    // ═══════════════════════════════════════════════
    // EDGE CASES
    // ═══════════════════════════════════════════════
    "0, false",     // Zero
    "-1, false",    // Negative
    "-100, false",  // Very negative
    "100, false",   // Well above
    "1000, false"   // Extreme value
})
void shouldValidateAgeEligibility(int age, boolean expectedEligibility) {
    // Arrange
    AgeValidator validator = new AgeValidator();
    // Act
    boolean result = validator.isEligible(age);
    // Assert
    assertThat(result)
        .as("Age %d should be %s", age, expectedEligibility ?  "eligible" : "not eligible")
        .isEqualTo(expectedEligibility);
}
Edge Cases Comuni da Testare
Tipo

Valori da Testare

Numeri 

0, -1, MAX_VALUE, MIN_VALUE, boundary ±1 

Stringhe 

null, "", " " (whitespace), very long string 

Collezioni 

null, empty, single item, many items 

Date 

null, past, future, today, leap year, timezone edge 

Oggetti 

null, oggetto con campi null 

Cosa Testare e Cosa Escludere
Matrice di Priorità
Priorità

Tipo di Codice

Target

Azione

🔴 Critica 

Business Logic, Domain Model, Algoritmi 

 90%+  

Test rigorosi, tutti gli edge case  

 🟡 Alta   

Service Layer, Use Cases                

 80%   

Happy path + error cases            

 🟢 Media  

Controller, Adapters                    

 60%   

Mapping e validazione input         

⚪ Escludi  

DTO, Config, Boilerplate                

  0%   

Non testare, escludi dalla coverage 

Cosa Testare (Dettaglio)
🔴 Critica - SEMPRE Testare


✅ Regole di business
✅ Calcoli e algoritmi
✅ Validazioni complesse
✅ State machine / workflow
✅ Trasformazioni di dati
✅ Gestione errori
✅ Autorizzazione / permessi
🟡 Alta - Testare i Flussi Principali


✅ Happy path del use case
✅ Gestione errori prevedibili
✅ Orchestrazione tra componenti
✅ Mapping input/output
⚪ Escludi - NON Testare


❌ Getter/Setter generati
❌ DTO senza logica
❌ Configurazioni statiche
❌ Codice generato (Lombok, MapStruct)
❌ Framework code (annotazioni Spring, etc.)
❌ Main class / Bootstrap
❌ Costanti
Configurazione Esclusioni
Java (JaCoCo)


<configuration>
    <excludes>
        <!-- DTO e Entity senza logica -->
        <exclude>**/dto/**</exclude>
        <exclude>**/entity/**</exclude>
        <exclude>**/model/**/*DTO.*</exclude>
        <!-- Configurazione -->
        <exclude>**/config/**</exclude>
        <exclude>**/*Config.*</exclude>
        <exclude>**/*Configuration.*</exclude>
        <!-- Bootstrap -->
        <exclude>**/*Application.*</exclude>
        <exclude>**/Application.*</exclude>
        <!-- Costanti e utility statiche -->
        <exclude>**/*Constants.*</exclude>
        <!-- Codice generato -->
        <exclude>**/generated/**</exclude>
    </excludes>
</configuration>
JavaScript/TypeScript (Jest)


collectCoverageFrom:  [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/**/index.ts',
    '!src/**/*. dto.ts',
    '!src/**/*. entity.ts',
    '!src/**/*.config.ts',
    '!src/**/*. module.ts',
    '!src/main. ts',
]
Manutenibilità e casi speciali
Anti-Pattern da Evitare
🔴 Critical Anti-Pattern (Bloccanti in Code Review)
1. Test Senza Assert


// ❌ SBAGLIATO:  Non verifica nulla, passa sempre
@Test
void testProcess() {
    service.process(data);
    // E poi?  Nessuna verifica! 
}
// ✅ CORRETTO
@Test
void shouldProcessDataSuccessfully() {
    Result result = service.process(data);
    assertThat(result.isSuccessful()).isTrue();
}
2. Catch Che Nasconde Errori


// ❌ SBAGLIATO:  Nasconde ogni errore, il test passa sempre
@Test
void testSomething() {
    try {
        service. doSomething(invalidData);
    } catch (Exception e) {
        // Silenziosamente ignorato! 
    }
}
// ✅ CORRETTO:  Verifica esplicita dell'eccezione
@Test
void shouldThrowException_whenDataIsInvalid() {
    assertThrows(ValidationException.class, () -> {
        service.doSomething(invalidData);
    });
}
3. Test Interdipendenti


// ❌ SBAGLIATO:  test2 dipende da test1
class BadTestClass {
    private static Order savedOrder; // Stato condiviso! 
    @Test
    void test1_createOrder() {
        savedOrder = orderService.create(data);
    }
    @Test
    void test2_processOrder() {
        orderService.process(savedOrder); // Fallisce se test1 non gira prima!
    }
}
// ✅ CORRETTO: Test indipendenti
class GoodTestClass {
    @Test
    void shouldCreateOrder() {
        Order order = orderService.create(data);
        assertThat(order).isNotNull();
    }
    @Test
    void shouldProcessOrder() {
        Order order = OrderFactory.created(); // Crea il proprio dato
        Result result = orderService. process(order);
        assertThat(result.isSuccessful()).isTrue();
    }
}
🟡 Warning Anti-Pattern (Da Correggere)
4. Test dell'Implementazione


// ❌ SBAGLIATO: Testa COME funziona, non COSA fa
@Test
void testInternals() {
    service.process(data);
    // Verifica dettagli implementativi
    verify(internalHelper, times(3)).doStep1();
    verify(internalHelper, times(2)).doStep2();
    verify(internalCache).put(any(), any());
}
// ✅ CORRETTO: Testa il COMPORTAMENTO
@Test
void shouldReturnProcessedResult_whenDataIsValid() {
    Result result = service.process(validData);
    assertThat(result.isSuccessful()).isTrue();
    assertThat(result.getValue()).isEqualTo(expectedValue);
}
5. Thread. sleep nei Test


// ❌ SBAGLIATO: Lento, fragile, non deterministico
@Test
void testAsyncOperation() {
    service.startAsyncProcess();
    Thread.sleep(5000); // 5 secondi di attesa! 
    assertThat(service. isComplete()).isTrue();
}
// ✅ CORRETTO:  Usa Awaitility o CompletableFuture
@Test
void shouldCompleteAsyncOperation() {
    service.startAsyncProcess();
    await().atMost(5, SECONDS)
           .untilAsserted(() -> {
               assertThat(service.isComplete()).isTrue();
           });
}
6. Magic Numbers


// ❌ SBAGLIATO:  Cosa significa 47?  Perché 100 e 0. 5?
@Test
void testCalculation() {
    assertThat(calculator.compute(100, 0.5)).isEqualTo(47);
}
// ✅ CORRETTO:  Costanti con nomi significativi
@Test
void shouldApplyHalfPriceDiscount_whenDiscountIs50Percent() {
    final int originalPrice = 100;
    final double fiftyPercentDiscount = 0.50;
    final int expectedDiscountedPrice = 50;
    int result = calculator.applyDiscount(originalPrice, fiftyPercentDiscount);
    assertThat(result).isEqualTo(expectedDiscountedPrice);
}
Tabella Riassuntiva
Anti-Pattern

Severità

Problema

Soluzione

Test senza assert     

   🔴    

Falso positivo    

Almeno un assert    

Catch generico        

   🔴    

Nasconde errori   

assertThrows        

Test interdipendenti  

   🔴    

Non riproducibile 

Setup indipendente  

Test implementazione  

   🟡    

Fragile           

Testa comportamento 

Thread.sleep          

   🟡    

Lento/fragile     

Awaitility          

Magic numbers         

   🟡    

Incomprensibile   

Costanti nominate   

Test troppo lunghi    

   🟡    

Manutenibilità    

Max 15-20 righe     

Mock everything       

   🟡    

Non testa nulla   

Mock solo esterni   

@Disabled senza issue 

   🟡    

Test perso        

Issue o elimina     

Gestione del Codice Legacy
La Sfida
Il codice legacy spesso presenta ostacoli ai test:



┌─────────────────────────────────────────────────────────────────┐
│                 SFIDE DEL LEGACY CODE                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ❌ Dipendenze hardcoded nel costruttore                        │
│  ❌ Static method ovunque                                        │
│  ❌ Singleton anti-pattern                                       │
│  ❌ Nessuna Dependency Injection                                 │
│  ❌ Metodi da 200+ righe                                         │
│  ❌ Nessun test esistente                                        │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
Strategia:  Characterization Testing
📖 Definizione
Un Characterization Test cattura il comportamento ATTUALE del codice, non quello "corretto".  Serve come rete di sicurezza prima del refactoring.



/**
 * Characterization Test
 * 
 * NON sappiamo se 47 è il valore "giusto", 
 * ma è quello che il codice fa OGGI. 
 * 
 * Questo test ci protegge da regressioni durante il refactoring. 
 */
@Test
void shouldReturn47_forLegacyCalculation_currentBehavior() {
    // Arrange
    LegacyCalculator calc = new LegacyCalculator();
    // Act
    int result = calc.compute(100, 0.5);
    // Assert - Documentiamo il comportamento esistente
    assertThat(result)
        .as("Legacy behavior - value observed, not necessarily correct")
        .isEqualTo(47);
}
Workflow per Modificare Legacy


┌─────────────────────────────────────────────────────────────────┐
│              LEGACY MODIFICATION WORKFLOW                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  1.  IDENTIFY                                                     │
│     └──▶ Quale codice devo modificare?                          │
│                    │                                             │
│                    ▼                                             │
│  2. CHARACTERIZE (Prima di toccare qualsiasi cosa!)             │
│     └──▶ Scrivi test che catturano il comportamento ATTUALE     │
│                    │                                             │
│                    ▼                                             │
│  3. VERIFY                                                       │
│     └──▶ I test passano?  Se no, aggiusta i TEST (non il codice) │
│                    │                                             │
│                    ▼                                             │
│  4. BREAK DEPENDENCIES (se necessario)                          │
│     └──▶ Applica tecniche di seam per rendere testabile         │
│                    │                                             │
│                    ▼                                             │
│  5. MODIFY                                                       │
│     └──▶ Ora puoi modificare il codice in sicurezza             │
│                    │                                             │
│                    ▼                                             │
│  6. ADD NEW TESTS                                                │
│     └──▶ Aggiungi test per il nuovo comportamento               │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
Tecniche di Rottura Dipendenze
Tecnica

Quando

Rischio

Esempio

Extract Interface        

Dipendenza da classe concreta 

🟢 Basso 

EmailSender → IEmailSender 

Parameterize Constructor 

Dipendenza hardcoded          

🟢 Basso 

Aggiungi costruttore con DI    

Subclass and Override    

Non puoi modificare la firma  

🟡 Medio 

Override metodo protetto       

Esempio:  Subclass and Override


// ═══════════════════════════════════════════════════════════════
// CODICE LEGACY - Non modificabile o difficile da modificare
// ═══════════════════════════════════════════════════════════════
public class PaymentProcessor {
    public Result process(Payment payment) {
        // ...  logica di business ... 
        // Dipendenza problematica: static call! 
        sendNotification(payment.getEmail());
        return Result.success();
    }
    // Metodo protected = punto di estensione
    protected void sendNotification(String email) {
        EmailService. send(email); // Static call non testabile
    }
}
// ═══════════════════════════════════════════════════════════════
// VERSIONE TESTABILE - Subclass che override il metodo problematico
// ═══════════════════════════════════════════════════════════════
class TestablePaymentProcessor extends PaymentProcessor {
    public boolean notificationSent = false;
    public String lastEmailSent = null;
    @Override
    protected void sendNotification(String email) {
        // Non invia email reali, traccia solo la chiamata
        notificationSent = true;
        lastEmailSent = email;
    }
}
// ═══════════════════════════════════════════════════════════════
// TEST
// ═══════════════════════════════════════════════════════════════
@Test
void shouldSendNotification_whenPaymentIsProcessed() {
    // Arrange
    TestablePaymentProcessor processor = new TestablePaymentProcessor();
    Payment payment = PaymentFactory.withEmail("customer@example.com");
    // Act
    Result result = processor.process(payment);
    // Assert
    assertThat(result.isSuccessful()).isTrue();
    assertThat(processor.notificationSent).isTrue();
    assertThat(processor. lastEmailSent).isEqualTo("customer@example.com");
}
Esempio:  Introduce Instance Delegator


// ═══════════════════════════════════════════════════════════════
// PROBLEMA: Static call a DateUtils non testabile
// ═══════════════════════════════════════════════════════════════
public class ReportGenerator {
    public Report generate(Data data) {
        Date now = DateUtils.getCurrentDate(); // Static!  Non posso controllare
        // ... usa 'now' nella logica ... 
    }
}
// ═══════════════════════════════════════════════════════════════
// SOLUZIONE:  Wrapper iniettabile
// ═══════════════════════════════════════════════════════════════
// 1. Crea interfaccia
public interface DateProvider {
    LocalDate getCurrentDate();
}
// 2. Implementazione reale (per produzione)
public class SystemDateProvider implements DateProvider {
    @Override
    public LocalDate getCurrentDate() {
        return LocalDate.now();
    }
}
// 3. Refactoring della classe
public class ReportGenerator {
    private final DateProvider dateProvider;
    // Costruttore per produzione (backward compatible)
    public ReportGenerator() {
        this(new SystemDateProvider());
    }
    // Costruttore per test (dependency injection)
    public ReportGenerator(DateProvider dateProvider) {
        this.dateProvider = dateProvider;
    }
    public Report generate(Data data) {
        LocalDate now = dateProvider.getCurrentDate(); // Ora è iniettabile! 
        // ... 
    }
}
// ═══════════════════════════════════════════════════════════════
// TEST con data controllata
// ═══════════════════════════════════════════════════════════════
@Test
void shouldGenerateReportWithCorrectDate() {
    // Arrange
    LocalDate fixedDate = LocalDate.of(2025, 1, 15);
    DateProvider fixedDateProvider = () -> fixedDate;
    ReportGenerator generator = new ReportGenerator(fixedDateProvider);
    // Act
    Report report = generator.generate(testData);
    // Assert
    assertThat(report.getGeneratedDate()).isEqualTo(fixedDate);
}
Operatività quotidiana
Checklist Best Practices Pre-Push
Best practice, cosa controllare prima del push
 

PRE-PUSH CHECKLIST

✅

Tutti i test passano localmente (mvn test / npm test)

✅

Coverage sul nuovo codice secondo la percentuale indicata

✅

Nessun test @Disabled senza issue tracciata

✅

Nomi dei test seguono la convention should_when

✅

Pattern AAA rispettato con commenti

✅

Nessun Thread.sleep() o dipendenza temporale

✅

Dipendenze esterne mockate (DB, API, File)

✅

Edge cases testati (null, empty, boundary)

✅

Nessun catch generico che nasconde errori

✅

Test indipendenti (nessuno stato condiviso)

Verifica Coverage Locale
Java (Maven)


# Esegui test con coverage
mvn clean test jacoco:report
# Apri il report
open target/site/jacoco/index. html
Java (Gradle)


# Esegui test con coverage
./gradlew test jacocoTestReport
# Apri il report
open build/reports/jacoco/test/html/index.html
Node.js / TypeScript


# Esegui test con coverage
npm test -- --coverage
# Coverage summary appare nel terminale
# Report HTML in coverage/lcov-report/index.html
Python


# Esegui test con coverage
pytest --cov=src --cov-report=html
# Apri il report
open htmlcov/index.html
. NET


# Esegui test con coverage
dotnet test --collect:"XPlat Code Coverage"
# Genera report HTML (richiede ReportGenerator)
reportgenerator -reports:coverage. cobertura.xml -targetdir:coveragereport
Quick Reference Card
Naming Convention


should[ExpectedBehavior]_when[Condition]
✅ shouldReturnEmpty_whenCartHasNoItems
✅ shouldThrowException_whenAmountIsNegative
❌ testCart
❌ test1
Pattern AAA


@Test
void shouldDoSomething_whenCondition() {
    // Arrange - Setup
    // Act - Una sola azione
    // Assert - Verifica
}
Cosa Mockare


✅ MOCKA              ❌ NON MOCKARE
─────────────         ───────────────
Database              Domain Model
API HTTP              Value Objects
File System           La classe sotto test
Email Service         Utility pure
Clock/Time            Collezioni
Coverage Target


🔴 CORE (Business Logic)     → 90%+
🟡 SERVICE (Use Cases)       → 80%
🟢 ADAPTER (Controller)      → 60%
⚪ INFRASTRUCTURE (DTO)      → Escludi
Edge Cases da Testare


Numeri:      0, -1, MAX, MIN, boundary ±1
Stringhe:   null, "", " ", very long
Collezioni: null, empty, 1 item, many
Date:        null, past, future, today
Oggetti:    null, campi null
Anti-Pattern Critici


🔴 Test senza assert      → Aggiungi assert
🔴 Catch generico         → Usa assertThrows
🔴 Test interdipendenti   → Isola ogni test
🟡 Thread.sleep()         → Usa Awaitility
🟡 Magic numbers          → Usa costanti