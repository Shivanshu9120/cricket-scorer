import jsPDF from 'jspdf';
import type { Match, MatchSummary } from '../types/cricket';

export const exportMatchSummaryToPDF = async (match: Match, summary: MatchSummary) => {
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 20;

  // Title
  pdf.setFontSize(24);
  pdf.setTextColor(0, 0, 0);
  pdf.text('Cricket Match Summary', pageWidth / 2, 30, { align: 'center' });

  // Match Details
  pdf.setFontSize(16);
  pdf.text('Match Details', margin, 50);
  
  pdf.setFontSize(12);
  pdf.text(`Teams: ${match.team1} vs ${match.team2}`, margin, 65);
  pdf.text(`Match Type: ${match.type}`, margin, 75);
  pdf.text(`Toss Winner: ${match.tossWinner}`, margin, 85);
  pdf.text(`Batting First: ${match.battingFirst}`, margin, 95);
  pdf.text(`Team Size: ${match.teamSize} players per team`, margin, 105);
  
  if (match.customOvers) {
    pdf.text(`Overs: ${match.customOvers}`, margin, 115);
  }

  // Result
  pdf.setFontSize(16);
  pdf.text('Result', margin, 140);
  
  pdf.setFontSize(14);
  pdf.setTextColor(0, 100, 0);
  pdf.text(`Winner: ${summary.winner}`, margin, 155);
  
  pdf.setFontSize(12);
  pdf.setTextColor(0, 0, 0);
  pdf.text(`Margin: ${summary.margin}`, margin, 165);

  // Innings Details
  if (match.innings.length >= 2) {
    const firstInnings = match.innings[0];
    const secondInnings = match.innings[1];

    pdf.setFontSize(16);
    pdf.text('Innings Details', margin, 190);

    // First Innings
    pdf.setFontSize(12);
    pdf.text('First Innings:', margin, 205);
    pdf.text(`Team: ${firstInnings.battingTeam}`, margin + 10, 215);
    pdf.text(`Score: ${firstInnings.totalRuns}/${firstInnings.totalWickets}`, margin + 10, 225);
    pdf.text(`Overs: ${firstInnings.overs.length}`, margin + 10, 235);
    pdf.text(`Extras: ${firstInnings.totalExtras.wides + firstInnings.totalExtras.noBalls + firstInnings.totalExtras.byes + firstInnings.totalExtras.legByes}`, margin + 10, 245);

    // Second Innings
    pdf.text('Second Innings:', margin, 260);
    pdf.text(`Team: ${secondInnings.battingTeam}`, margin + 10, 270);
    pdf.text(`Score: ${secondInnings.totalRuns}/${secondInnings.totalWickets}`, margin + 10, 280);
    pdf.text(`Overs: ${secondInnings.overs.length}`, margin + 10, 290);
    pdf.text(`Extras: ${secondInnings.totalExtras.wides + secondInnings.totalExtras.noBalls + secondInnings.totalExtras.byes + secondInnings.totalExtras.legByes}`, margin + 10, 300);
  }

  // Key Performances
  pdf.addPage();
  
  pdf.setFontSize(16);
  pdf.text('Key Performances', margin, 30);

  // Top Batsman
  pdf.setFontSize(14);
  pdf.text('Top Batsman:', margin, 50);
  
  pdf.setFontSize(12);
  pdf.text(`Name: ${summary.keyPerformances.topBatsman.name}`, margin + 10, 65);
  pdf.text(`Role: ${summary.keyPerformances.topBatsman.role}`, margin + 10, 75);
  pdf.text(`Runs: ${summary.keyPerformances.topBatsman.battingStats.runs}`, margin + 10, 85);
  pdf.text(`Balls: ${summary.keyPerformances.topBatsman.battingStats.balls}`, margin + 10, 95);
  pdf.text(`Strike Rate: ${summary.keyPerformances.topBatsman.battingStats.strikeRate}`, margin + 10, 105);
  pdf.text(`4s/6s: ${summary.keyPerformances.topBatsman.battingStats.fours}/${summary.keyPerformances.topBatsman.battingStats.sixes}`, margin + 10, 115);

  // Top Bowler
  pdf.setFontSize(14);
  pdf.text('Top Bowler:', margin, 140);
  
  pdf.setFontSize(12);
  pdf.text(`Name: ${summary.keyPerformances.topBowler.name}`, margin + 10, 155);
  pdf.text(`Role: ${summary.keyPerformances.topBowler.role}`, margin + 10, 165);
  pdf.text(`Wickets: ${summary.keyPerformances.topBowler.bowlingStats.wickets}`, margin + 10, 175);
  pdf.text(`Overs: ${summary.keyPerformances.topBowler.bowlingStats.overs}.${summary.keyPerformances.topBowler.bowlingStats.balls}`, margin + 10, 185);
  pdf.text(`Runs: ${summary.keyPerformances.topBowler.bowlingStats.runs}`, margin + 10, 195);
  pdf.text(`Economy: ${summary.keyPerformances.topBowler.bowlingStats.economy}`, margin + 10, 205);

  // Footer
  pdf.setFontSize(10);
  pdf.setTextColor(100, 100, 100);
  pdf.text(`Generated on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}`, pageWidth / 2, pageHeight - 10, { align: 'center' });

  // Save the PDF
  pdf.save(`cricket-match-summary-${match.team1}-vs-${match.team2}.pdf`);
};

export const exportMatchSummaryAsHTML = (match: Match, summary: MatchSummary): string => {
  const firstInnings = match.innings[0];
  const secondInnings = match.innings[1];

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Cricket Match Summary</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .header { text-align: center; margin-bottom: 30px; }
        .section { margin-bottom: 20px; }
        .section h2 { color: #333; border-bottom: 2px solid #333; padding-bottom: 5px; }
        .details { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .detail-item { margin-bottom: 10px; }
        .label { font-weight: bold; color: #666; }
        .value { color: #333; }
        .performance { background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 10px 0; }
        .footer { text-align: center; margin-top: 30px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>Cricket Match Summary</h1>
      </div>
      
      <div class="section">
        <h2>Match Details</h2>
        <div class="details">
          <div class="detail-item">
            <span class="label">Teams:</span>
            <span class="value">${match.team1} vs ${match.team2}</span>
          </div>
          <div class="detail-item">
            <span class="label">Match Type:</span>
            <span class="value">${match.type}</span>
          </div>
          <div class="detail-item">
            <span class="label">Toss Winner:</span>
            <span class="value">${match.tossWinner}</span>
          </div>
          <div class="detail-item">
            <span class="label">Batting First:</span>
            <span class="value">${match.battingFirst}</span>
          </div>
          <div class="detail-item">
            <span class="label">Team Size:</span>
            <span class="value">${match.teamSize} players per team</span>
          </div>
          ${match.customOvers ? `
          <div class="detail-item">
            <span class="label">Overs:</span>
            <span class="value">${match.customOvers}</span>
          </div>
          ` : ''}
        </div>
      </div>
      
      <div class="section">
        <h2>Result</h2>
        <div class="detail-item">
          <span class="label">Winner:</span>
          <span class="value" style="color: #28a745; font-weight: bold;">${summary.winner}</span>
        </div>
        <div class="detail-item">
          <span class="label">Margin:</span>
          <span class="value">${summary.margin}</span>
        </div>
      </div>
      
      <div class="section">
        <h2>Innings Details</h2>
        <div class="details">
          <div>
            <h3>First Innings</h3>
            <div class="detail-item">
              <span class="label">Team:</span>
              <span class="value">${firstInnings.battingTeam}</span>
            </div>
            <div class="detail-item">
              <span class="label">Score:</span>
              <span class="value">${firstInnings.totalRuns}/${firstInnings.totalWickets}</span>
            </div>
            <div class="detail-item">
              <span class="label">Overs:</span>
              <span class="value">${firstInnings.overs.length}</span>
            </div>
            <div class="detail-item">
              <span class="label">Extras:</span>
              <span class="value">${firstInnings.totalExtras.wides + firstInnings.totalExtras.noBalls + firstInnings.totalExtras.byes + firstInnings.totalExtras.legByes}</span>
            </div>
          </div>
          <div>
            <h3>Second Innings</h3>
            <div class="detail-item">
              <span class="label">Team:</span>
              <span class="value">${secondInnings.battingTeam}</span>
            </div>
            <div class="detail-item">
              <span class="label">Score:</span>
              <span class="value">${secondInnings.totalRuns}/${secondInnings.totalWickets}</span>
            </div>
            <div class="detail-item">
              <span class="label">Overs:</span>
              <span class="value">${secondInnings.overs.length}</span>
            </div>
            <div class="detail-item">
              <span class="label">Extras:</span>
              <span class="value">${secondInnings.totalExtras.wides + secondInnings.totalExtras.noBalls + secondInnings.totalExtras.byes + secondInnings.totalExtras.legByes}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="section">
        <h2>Key Performances</h2>
        <div class="details">
          <div class="performance">
            <h3>Top Batsman</h3>
            <div class="detail-item">
              <span class="label">Name:</span>
              <span class="value">${summary.keyPerformances.topBatsman.name}</span>
            </div>
            <div class="detail-item">
              <span class="label">Role:</span>
              <span class="value">${summary.keyPerformances.topBatsman.role}</span>
            </div>
            <div class="detail-item">
              <span class="label">Runs:</span>
              <span class="value">${summary.keyPerformances.topBatsman.battingStats.runs}</span>
            </div>
            <div class="detail-item">
              <span class="label">Balls:</span>
              <span class="value">${summary.keyPerformances.topBatsman.battingStats.balls}</span>
            </div>
            <div class="detail-item">
              <span class="label">Strike Rate:</span>
              <span class="value">${summary.keyPerformances.topBatsman.battingStats.strikeRate}</span>
            </div>
            <div class="detail-item">
              <span class="label">4s/6s:</span>
              <span class="value">${summary.keyPerformances.topBatsman.battingStats.fours}/${summary.keyPerformances.topBatsman.battingStats.sixes}</span>
            </div>
          </div>
          <div class="performance">
            <h3>Top Bowler</h3>
            <div class="detail-item">
              <span class="label">Name:</span>
              <span class="value">${summary.keyPerformances.topBowler.name}</span>
            </div>
            <div class="detail-item">
              <span class="label">Role:</span>
              <span class="value">${summary.keyPerformances.topBowler.role}</span>
            </div>
            <div class="detail-item">
              <span class="label">Wickets:</span>
              <span class="value">${summary.keyPerformances.topBowler.bowlingStats.wickets}</span>
            </div>
            <div class="detail-item">
              <span class="label">Overs:</span>
              <span class="value">${summary.keyPerformances.topBowler.bowlingStats.overs}.${summary.keyPerformances.topBowler.bowlingStats.balls}</span>
            </div>
            <div class="detail-item">
              <span class="label">Runs:</span>
              <span class="value">${summary.keyPerformances.topBowler.bowlingStats.runs}</span>
            </div>
            <div class="detail-item">
              <span class="label">Economy:</span>
              <span class="value">${summary.keyPerformances.topBowler.bowlingStats.economy}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="footer">
        Generated on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
      </div>
    </body>
    </html>
  `;
}; 