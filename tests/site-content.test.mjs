import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const home=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const mind=readFileSync(new URL('../minddocket/index.html',import.meta.url),'utf8');
const garmin=readFileSync(new URL('../garmin/index.html',import.meta.url),'utf8');
test('MindDocket shows availability and trial-to-paid membership pricing accurately',()=>{
 assert.match(home,/Available on iPhone and iPad/);
 assert.match(mind,/https:\/\/apps\.apple\.com\/us\/app\/id6832614651/);
 assert.match(mind,/\$49\.99/);
 assert.match(mind,/\$9\.99/);
 assert.match(mind,/7-day free trial/);
 assert.match(mind,/Membership · Upcoming/);
 assert.doesNotMatch(mind,/>Free<|\$0(?:<|\s)|Download for free|Start free/);
 assert.match(mind,/iPad update · In review/);
 for(const kind of ['ideas','workouts','exercises','recipes','shopping','entertainment']) assert.match(mind,new RegExp('data-kind="'+kind+'"'));
});
test('home preserves interactive hooks, contact form and booking link',()=>{
 for(const id of ['sensor-play','sensor-next','puck-screen','puck-heading','story-image','story-caption','interface-display','contact-form','contact-success','contact-again']) assert.ok(home.includes('id="'+id+'"'),id);
 assert.match(home,/https:\/\/calendar\.app\.google\/fxoMtwEKzqQfTcPJA/);
 assert.match(home,/fetch\('\/api\/contact'/);
 assert.equal((home.match(/class="applied-card"/g)||[]).length,3);
});
test('Garmin introductions accurately identify preview status',()=>{
 assert.match(garmin,/live Garmin connection, workout delivery, and post-sync activity are coming soon/);
 assert.match(garmin,/Garmin connection and workout delivery are not live yet/);
});
test('HTML pages have unique ids and valid local fragment links',()=>{
 for(const html of [home,mind,garmin]){
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
  assert.equal(ids.length,new Set(ids).size,'duplicate id');
  for(const [,fragment] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(fragment),'missing fragment '+fragment);
 }
});

test('hero actions are a matching primary and secondary pair without external arrows',()=>{
 const actions=home.match(/<div class="hero-actions">(.*?)<\/div>/s)?.[1];
 assert.ok(actions);
 assert.match(actions,/class="button hero-primary" href="#applied-work">Explore my work<\/a>/);
 assert.match(actions,/class="button hero-secondary" href="#contact">Let’s talk<\/a>/);
 assert.doesNotMatch(actions,/↗/);
});
test('career section gives a concise past-to-present story without changing contact paths',()=>{
 const career=home.match(/<section class="career-proof wrap"[^>]*>([\s\S]*?)<\/section>/)?.[1];
 assert.ok(career);
 assert.match(career,/I’m building on my own terms/);
 for(const milestone of ['MaxPerformer','1987','Old Dominion University','1992','Olympic Training Center','Western Kentucky University','1995','Technogym','1997','Functional Solutions','2015','2020','PEAR Health Labs','SVP of Product','Fire and Ice Wellness','longevity, strength, and recovery','Vantage']) assert.ok(career.includes(milestone),milestone);
 assert.equal((career.match(/<li>/g)||[]).length,3);
});
