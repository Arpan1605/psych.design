import type { CaseStudy } from './types'
import { shot, shots } from '../screens/Shot'
import logo from '../assets/logos/makemytrip.webp'
import home from '../assets/mmt/home.webp'
import prompts from '../assets/mmt/prompts.webp'
import askCity from '../assets/mmt/ask-city.webp'
import conceptTripCard from '../assets/mmt/concept-trip-card.webp'
import conceptDates from '../assets/mmt/concept-dates.webp'
import conceptFlightsFirst from '../assets/mmt/concept-flights-first.webp'
import conceptResults from '../assets/mmt/concept-results.webp'
import conceptFares from '../assets/mmt/concept-fares.webp'
import conceptList from '../assets/mmt/concept-list.webp'
import conceptAllFares from '../assets/mmt/concept-all-fares.webp'
import conceptAiForm from '../assets/mmt/concept-ai-form.webp'
import askDate from '../assets/mmt/ask-date.webp'
import working from '../assets/mmt/working.webp'
import askAirport from '../assets/mmt/ask-airport.webp'
import result from '../assets/mmt/result.webp'
import fareTable from '../assets/mmt/fare-table.webp'
import travellers from '../assets/mmt/travellers.webp'
import search from '../assets/mmt/search.webp'
import list from '../assets/mmt/list.webp'
import specialFare from '../assets/mmt/special-fare.webp'
import fareCards from '../assets/mmt/fare-cards.webp'
import tripSecure from '../assets/mmt/trip-secure.webp'
import payment from '../assets/mmt/payment.webp'

/**
 * MakeMyTrip: booking a Goa flight with the Myra AI chat, giving up, and booking it by hand.
 * Real screenshots, contact details masked. Prices, quotes and times come from the
 * screenshots; "concept" images are Arpan's proposed redesigns. Highlight boxes are in % of each one.
 */
export const mmt: CaseStudy = {
  slug: 'makemytrip-ai-detour',
  title: 'MakeMyTrip: the AI shortcut that became a detour',
  summary: 'I tried to book a Goa flight with MakeMyTrip’s AI assistant. Seven minutes later I gave up and did it by hand.',
  logo: { src: logo, name: 'MakeMyTrip' },
  category: 'Travel UX',
  tagline: '…why adding AI isn’t the same as making it easier.',
  persona: { name: 'Arpan', role: 'Planning a Goa trip with friends' },
  readingTime: '6 min',
  tags: ['Travel', 'AI assistants', 'Conversational UX'],
  startPsych: 55,
  farewell: 'outOfOffice',
  takeaway:
    'AI earns its place when it removes steps. Myra turned one form into a conversation, then handed me another form. Without thoughtful UX, AI is just one more feature added to keep up with the trend, and people quietly walk around it.',
  goals: [
    { title: 'Start the search', icon: 'search' },
    { title: 'Share my trip details', icon: 'calendar' },
    { title: 'Compare flights and fares', icon: 'card' },
    { title: 'Book my ticket', icon: 'check' },
  ],
  slides: [
    {
      id: 'meet-myra',
      label: 'Meet Myra',
      emotion: 2,
      psych: 66,
      goal: 0,
      recap: 'An AI that books my flight? I was in.',
      screen: shots(
        [0, shot(home, {
          alt: 'MakeMyTrip home screen with the Myra AI search bar above the Flights tile',
          highlights: [null, { x: 3, y: 11.2, w: 94, h: 9.4 }, { x: 3, y: 11.2, w: 94, h: 9.4 }],
        })],
        [3, shot(prompts, {
          alt: 'Trending prompts from Myra, the first one is Cheapest flights to Goa',
          highlights: [null, null, null, { x: 5.5, y: 21.6, w: 89, h: 9.2 }],
        })],
      ),
      beats: [
        { kind: 'narration', text: 'Goa with friends is finally happening. I open MakeMyTrip to book my flight.', pose: 'vacation' },
        { kind: 'thought', text: 'Oh, there’s an AI now. Let it do the searching for me!' },
        {
          kind: 'principle',
          title: 'Visual hierarchy',
          text: 'The glowing AI bar sits above Flights, the thing I came for. Putting it first tells people “this is the better way”, and that promise has to be kept.',
        },
        { kind: 'speech', text: '“Cheapest flights to Goa.” It read my mind.' },
      ],
    },
    {
      id: 'ask-city',
      label: 'Which city?',
      emotion: 0,
      psych: 58,
      goal: 1,
      recap: 'Question one: where am I flying from?',
      recapBeat: 2,
      screen: shots(
        [0, shot(askCity, {
          alt: 'Myra asks which city to depart from and lists five cities',
          highlights: [null, { x: 3, y: 33.5, w: 94, h: 37 }],
        })],
        [3, shot(conceptTripCard, {
          alt: 'Concept: Myra replies with one trip card, from Bengaluru (nearest to you) to Goa (all airports), date and travellers ready to edit, and a Search flights button',
        })],
      ),
      beats: [
        { kind: 'narration', text: 'I tap the prompt. Myra thinks for a moment, then says “Done! Here’s what I’ve put together!”', pose: 'waiting' },
        { kind: 'thought', text: 'Done? What you’ve put together is… a question.', pose: 'yTho' },
        {
          kind: 'principle',
          title: 'Tesler’s law',
          text: 'Complexity doesn’t disappear, it only moves. Origin, date and airport still have to come from me. The chat just asks for them one at a time.',
        },
        {
          kind: 'fix',
          text: 'Ask once. Show one small trip card with my nearest city prefilled and the date and travellers ready to edit, then search.',
        },
        { kind: 'speech', text: 'If only! One card, one tap.', pose: 'clap' },
      ],
    },
    {
      id: 'ask-date',
      label: 'Which date?',
      emotion: 1,
      psych: 62,
      goal: 1,
      recap: '₹2,500 on the 6th. I was hooked again.',
      recapBeat: 3,
      screen: shots(
        [0, shot(askDate, {
          alt: 'Myra says fares start from 2,500 rupees and lists the cheapest dates, then asks for a date',
          highlights: [null, { x: 4, y: 61, w: 92, h: 6.2 }, { x: 4, y: 61, w: 92, h: 6.2 }, { x: 4, y: 81, w: 92, h: 4.2 }],
        })],
        [4, shot(conceptDates, {
          alt: 'Concept: Myra lists the cheapest upcoming days, leaves out today because it is almost over, and labels fares as estimates',
        })],
      ),
      beats: [
        { kind: 'narration', text: 'I say Bengaluru. Myra replies with a fare overview, and asks for a date.' },
        { kind: 'speech', text: '₹2,500 on the 6th? Yes please, that one.' },
        {
          kind: 'principle',
          title: 'Anchoring',
          text: 'The first number becomes the yardstick. From here on, every fare I see is judged against ₹2,500.',
        },
        { kind: 'thought', text: 'Wait, it’s suggesting the 1st. That’s today, and it’s 11:44 PM!', pose: 'yTho' },
        {
          kind: 'fix',
          text: 'Check suggestions against the clock. A day with 16 minutes left isn’t a useful first option, however cheap it looks. One odd suggestion makes people doubt the rest.',
        },
      ],
    },
    {
      id: 'ask-again',
      label: 'More questions',
      emotion: -2,
      psych: 42,
      goal: 1,
      recap: 'All that “work” ended in another question.',
      recapBeat: 3,
      screen: shots(
        [0, shot(working, {
          alt: 'Myra listing progress steps such as reviewing prices and confirming the fare is still available, which appears twice',
          highlights: [{ x: 5, y: 30.5, w: 90, h: 50 }, { x: 8, y: 64.8, w: 70, h: 14.6 }],
        })],
        [2, shot(askAirport, {
          alt: 'Myra asks about morning or evening flights and offers four options mixing times and airports',
          highlights: [null, null, { x: 4, y: 47.4, w: 92, h: 30.8 }],
        })],
        [4, shot(conceptFlightsFirst, {
          alt: 'Concept: Myra shows Sunday flights straight away, with time and airport as optional filters above the list',
        })],
      ),
      beats: [
        { kind: 'narration', text: 'I pick the 6th. A long list of steps rolls past…', pose: 'waiting' },
        { kind: 'thought', text: '“Confirming the fare is still available.” Twice. This is going to be good.' },
        { kind: 'speech', text: 'Another question?! Morning, evening, or… an airport?', pose: 'confused' },
        {
          kind: 'principle',
          pose: 'sippingTea',
          title: 'The labor illusion',
          text: 'Showing the work makes people value a wait, but only when the result lives up to it. All that checking, and still not one flight on screen.',
        },
        {
          kind: 'fix',
          text: 'Show real flights first, then offer time and airport as filters on top. Nobody should have to choose an airport before seeing a price.',
        },
      ],
    },
    {
      id: 'result',
      label: 'The results',
      emotion: -2,
      psych: 30,
      goal: 2,
      recap: 'The ₹2,500 flight became ₹3,489.',
      recapBeat: 3,
      screen: shots(
        [0, shot(result, {
          alt: 'Myra showing one Alliance Air card at 3,489 rupees, first of five, with a satisfaction survey over the bottom of the screen',
          highlights: [
            { x: 4, y: 20.5, w: 92, h: 52 },
            { x: 12, y: 54.3, w: 58, h: 4.6 },
            { x: 3, y: 77.4, w: 94, h: 16 },
            { x: 3, y: 9.8, w: 90, h: 8.4 },
          ],
        })],
        [4, shot(conceptResults, {
          alt: 'Concept: a sortable flight list with live fares and a note that the earlier 2,500 rupees was an estimate',
        })],
      ),
      beats: [
        { kind: 'narration', text: 'I choose Dabolim. Four messages in, I finally see flights: one card at a time, out of five.' },
        { kind: 'thought', text: '₹3,489? A minute ago the 6th was ₹2,500.', pose: 'srsly' },
        { kind: 'speech', text: 'And you’re asking if I’m satisfied? I haven’t booked anything!', pose: 'bruh' },
        {
          kind: 'principle',
          title: 'Expectation gap',
          text: 'People judge a result against what they were promised. Now Myra says the 1st is about ₹500 cheaper, after listing both dates at the same ₹2,500.',
        },
        {
          kind: 'fix',
          text: 'Never quote a fare you can’t show. Label estimates clearly, list flights so they can be compared, and ask for feedback after the booking.',
        },
      ],
    },
    {
      id: 'fare-table',
      label: 'Trust me',
      emotion: -2,
      psych: 22,
      goal: 2,
      recap: '“No additional perks,” it said, beside a cut-off table.',
      recapBeat: 2,
      screen: shots(
        [0, shot(fareTable, {
          alt: 'A fare table cut off at the right edge, and Myra recommending Super Saver because higher tiers offer no additional perks',
          highlights: [null, { x: 4, y: 47.7, w: 92, h: 17.6 }, { x: 4, y: 65.8, w: 92, h: 8.8 }],
        })],
        [3, shot(conceptFares, {
          alt: 'Concept: Super Saver and Value side by side with cancellation and date change rules, and a recommendation that links to its source',
        })],
      ),
      beats: [
        { kind: 'narration', text: '“Book the Alliance Air flight.” Instead of booking, Myra opens a fare table.' },
        { kind: 'thought', text: 'The table runs off the screen. What’s in the other columns?', pose: 'thinking' },
        {
          kind: 'principle',
          title: 'Automation bias',
          text: 'A confident recommendation is easy to accept without checking. “Significantly more without offering additional perks” sounds final. Hold that thought.',
        },
        {
          kind: 'fix',
          pose: 'yellowCard',
          text: 'Let people check the AI. Fit the full comparison on screen, including cancellation and date changes, and show what the advice is based on.',
        },
      ],
    },
    {
      id: 'travellers',
      label: 'Another form',
      emotion: -3,
      psych: 10,
      goal: 3,
      recap: 'Six messages to arrive at a form. I gave up.',
      screen: shot(travellers, {
        alt: 'Confirm travellers sheet with an empty traveller list and a Done, 0 travellers button; contact details masked',
        highlights: [{ x: 4, y: 25.2, w: 92, h: 6 }, { x: 8, y: 1.6, w: 17, h: 3 }],
      }),
      beats: [
        { kind: 'narration', text: 'Six messages later, Myra opens… a form. I still have to type everything myself.', pose: 'outOfGas' },
        { kind: 'thought', text: '11:49. I started at 11:42. Seven minutes for this?', pose: 'bruh' },
        {
          kind: 'principle',
          title: 'Sunk cost',
          text: 'After seven minutes it feels wasteful to leave, so people push on. A flow that depends on this isn’t helping anyone.',
        },
        { kind: 'speech', text: 'Forget it. I’ll book it the usual way.', pose: 'redFlag' },
      ],
    },
    {
      id: 'manual-search',
      label: 'The usual way',
      emotion: 1,
      psych: 46,
      goal: 1,
      recap: 'One screen, and real flights straight after.',
      recapBeat: 3,
      screen: shots(
        [0, shot(search, {
          alt: 'The regular flight search form with route, date, travellers and class on one screen',
          highlights: [{ x: 3, y: 17, w: 94, h: 25 }],
        })],
        [2, shot(list, {
          alt: 'Flight list with prices by day, sort and filter, and the Ask Myra button covering a fare',
          highlights: [null, null, { x: 3, y: 34.7, w: 94, h: 12.8 }, { x: 76, y: 84.6, w: 22, h: 9.2 }],
        })],
        [4, shot(conceptList, {
          alt: 'Concept: Ask Myra moved into the filter row, so every fare in the list is visible',
        })],
      ),
      beats: [
        { kind: 'narration', text: 'Back to Flights. Route, date, travellers and class, all on one screen.' },
        {
          kind: 'principle',
          title: 'Recognition over recall',
          text: 'A form shows every question at once, so I can see it, fix it and go. What took Myra several messages fits in a single glance.',
        },
        { kind: 'thought', text: 'Prices by day, sort, filter, and nearby airports in the same list. Much better.' },
        { kind: 'speech', text: 'But why is “Ask Myra” sitting on a price?', pose: 'yTho' },
        {
          kind: 'fix',
          pose: 'sippingTea',
          text: 'The “Ask Myra” bubble sits right on top of a fare, the one thing people came to compare. Help should never hide the answer.',
        },
      ],
    },
    {
      id: 'manual-fares',
      label: 'What AI left out',
      emotion: 1,
      psych: 58,
      goal: 2,
      recap: 'The options Myra never showed me.',
      recapBeat: 3,
      screen: shots(
        [0, shot(specialFare, {
          alt: 'Fare options sheet with a special fare at 3,443 rupees including price drop protection, and a note about the airport',
          highlights: [{ x: 8, y: 20.6, w: 84, h: 8 }, { x: 7, y: 56.4, w: 86, h: 15.4 }],
        })],
        [2, shot(fareCards, {
          alt: 'Super Saver at 3,444 rupees is non-refundable while Alliance Value at 11,004 rupees can be cancelled for a fee',
          highlights: [null, null, { x: 10, y: 70, w: 82, h: 4.4 }],
        })],
        [4, shot(conceptAllFares, {
          alt: 'Concept: Myra lists the same fares as the booking page, says which fare it left out, and warns about the airport',
        })],
      ),
      beats: [
        { kind: 'narration', text: 'Same Alliance Air flight, but now I’m warned that this airport is 43 km from the one I searched.' },
        { kind: 'speech', text: 'A ₹3,443 fare with price drop protection included? It wasn’t in Myra’s table.' },
        { kind: 'thought', text: 'And Value does have a perk: it can be cancelled for a fee. Super Saver can’t.', pose: 'srsly' },
        {
          kind: 'principle',
          title: 'Joint evaluation',
          text: 'People weigh trade-offs better when options sit together with the same rows. I can see what the extra money buys, and decide for myself.',
        },
        {
          kind: 'fix',
          text: 'Give the AI the same fares and rules as the booking page. If it leaves options out, it should say so.',
        },
      ],
    },
    {
      id: 'payment',
      label: 'At payment',
      emotion: 1,
      psych: 56,
      goal: 3,
      recap: 'Three minutes to payment. Not perfect, but done.',
      recapBeat: 2,
      screen: shots(
        [0, shot(tripSecure, {
          alt: 'Trip Secure insurance offer with yes and no options',
          highlights: [{ x: 7, y: 54, w: 86, h: 15.2 }],
        })],
        [1, shot(payment, {
          alt: 'Payment screen with a total of 3,889 rupees: 3,444 fare plus 445 convenience fee; contact details masked',
          highlights: [null, { x: 3, y: 12.8, w: 94, h: 12.4 }, { x: 8, y: 1.6, w: 17, h: 3 }],
        })],
        [3, shot(conceptAiForm, {
          alt: 'Concept: one typed sentence fills in the normal flight search form, ready to check and search',
        })],
      ),
      beats: [
        { kind: 'narration', text: 'I skip insurance, price protection and a cab, and keep going.', pose: 'noComment' },
        {
          kind: 'principle',
          title: 'Drip pricing',
          text: 'The usual way has its own flaw: ₹3,444 becomes ₹3,889 once a ₹445 convenience fee shows up at payment. Show it from the start.',
        },
        { kind: 'speech', text: '11:56 to 11:59. Three minutes, and I’m at payment.' },
        {
          kind: 'fix',
          pose: 'dropMic',
          text: 'Let AI do what forms can’t: one sentence in, a filled-in search out, with every fare on the normal list. Start from the task, then add AI.',
        },
      ],
    },
  ],
}
