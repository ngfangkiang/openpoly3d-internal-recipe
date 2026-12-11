// Asset: stopwatch_golden_stasis | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Golden Stasis Stopwatch — ornate gilded chrono-relic with recessed astrolabe dial,
// domed crystal lens, prismatic stasis crown plunger, and dual orbiting rune rings.

export const meta = {
    id: 'stopwatch_golden_stasis',
    name: 'Golden Stasis Stopwatch',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'time_stasis_relic'],
    sceneTags: ['stopwatch', 'golden', 'stasis', 'relic', 'clockwork', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        caseScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        hasPlinthCradle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Golden Stasis Relic',
            values: { rarity: 'legendary', accentColor: '', caseScale: 1.0, hasOrbitRings: true, hasPlinthCradle: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Chronometer',
            values: { rarity: 'rare', accentColor: '', caseScale: 0.85, hasOrbitRings: false, hasPlinthCradle: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Aegis Timepiece',
            values: { rarity: 'legendary', accentColor: '#FFAA2C', caseScale: 1.18, hasOrbitRings: true, hasPlinthCradle: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Active Stasis Surge',
            values: { rarity: 'epic', accentColor: '#00E5FF', caseScale: 1.05, hasOrbitRings: true, hasPlinthCradle: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Claw-Stand Watch',
            values: { rarity: 'epic', accentColor: '#FFD24C', caseScale: 1.10, hasOrbitRings: false, hasPlinthCradle: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'arcane_hourglass_relic', 'clockwork_compass_medallion', 'gilded_relic_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeCogPoints,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const caseScale = clamp(options.caseScale, 0.85, 1.20, 1.0);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const hasPlinthCradle = options.hasPlinthCradle !== undefined ? Boolean(options.hasPlinthCradle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, caseScale, hasOrbitRings, hasPlinthCradle, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { gold: '#B8C4D0', trim: '#394659', velvet: '#244A7A', dial: '#F3F6FA', glow: '#00E5FF' },
        epic: { gold: '#D4A24C', trim: '#3D324C', velvet: '#5C2452', dial: '#FBF3E0', glow: '#B26BFF' },
        legendary: { gold: '#E2B24A', trim: '#46372C', velvet: '#1F3F73', dial: '#FFF7E4', glow: '#FFD24C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rCase = 0.140 * caseScale * S;
    const caseD = 0.068 * caseScale * S;
    const baseH = (hasPlinthCradle ? 0.056 : 0.032) * S;
    const caseY = baseH + rCase + 0.010 * S;

    const L = strictLayout({
        S,
        caseScale,
        rCase,
        caseD,
        rDial: rCase * 0.78,
        rBezelInner: rCase * 0.80,
        baseH,
        rBase: Math.max(0.118 * S, rCase * 0.88),
        caseY,
        stemH: 0.038 * S,
        rStem: 0.020 * S,
        crownH: 0.028 * S,
        rCrown: 0.030 * S,
        bowR: 0.044 * S,
        rRing1: rCase + 0.046 * S,
        rRing2: rCase + 0.072 * S,
        hasOrbitRings,
        hasPlinthCradle
    });

    const matGold = makeMat('mat_stasis_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_stasis_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.46, hdrMetalness: 0.76,
        microKind: 'metal'
    });
    const matVelvet = makeMat('mat_stasis_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matDialPlate = makeMat('mat_stasis_dial', 'primary_surface', {
        color: pal.dial, roughness: 0.44, metalness: 0.04
    });
    const matCrystal = makeMat('mat_stasis_crystal', 'glass_clear', {
        color: '#DCF5FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_stasis_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matRing = makeMat('mat_stasis_ring', 'metal_hardware', {
        color: pal.gold, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });

    const matDialDecal = makeCanvasDecal('mat_stasis_dial_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        const grad = ctx.createRadialGradient(cx, cy, r * 0.08, cx, cy, r);
        grad.addColorStop(0, '#FFFDF5');
        grad.addColorStop(0.75, '#F6E8C8');
        grad.addColorStop(1, '#DFC48E');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#6A4E23';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.95, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#B88934';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.36, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 60; i++) {
            const a = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
            const isMajor = i % 5 === 0;
            const r0 = r * (isMajor ? 0.80 : 0.87);
            const r1 = r * 0.93;
            ctx.strokeStyle = isMajor ? '#3A2A14' : '#7D6032';
            ctx.lineWidth = isMajor ? 5 : 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.stroke();
        }

        ctx.fillStyle = '#2F2318';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const numerals = [
            ['XII', 0, -0.60], ['III', 0.60, 0], ['VI', 0, 0.60], ['IX', -0.60, 0]
        ];
        for (const [txt, nx, ny] of numerals) {
            ctx.fillText(txt, cx + nx * r, cy + ny * r, r * 0.32);
        }

        ctx.strokeStyle = '#C9963B';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.14, cy - r * 0.22);
        ctx.lineTo(cx + r * 0.14, cy - r * 0.22);
        ctx.lineTo(cx - r * 0.14, cy + r * 0.22);
        ctx.lineTo(cx + r * 0.14, cy + r * 0.22);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = '#5B421D';
        ctx.font = 'bold 18px Georgia, serif';
        ctx.fillText('STASIS', cx, cy - r * 0.34, r * 0.55);
    }, { size: 512, clipCircle: true, roughness: 0.38, metalness: 0.08 });

    const matBackDecal = makeCanvasDecal('mat_stasis_back_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4E1B';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.64, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.22, cy + Math.sin(a) * r * 0.22);
            ctx.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
            ctx.stroke();
        }
        ctx.fillStyle = '#5A3E14';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 512, clipCircle: true, roughness: 0.30, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stasis_gold) matByName.mat_stasis_gold.color.set(p.gold);
        if (matByName.mat_stasis_ring) matByName.mat_stasis_ring.color.set(p.gold);
        if (matByName.mat_stasis_trim) matByName.mat_stasis_trim.color.set(p.trim);
        if (matByName.mat_stasis_velvet) matByName.mat_stasis_velvet.color.set(p.velvet);
        if (matByName.mat_stasis_dial) matByName.mat_stasis_dial.color.set(p.dial);
        if (matByName.mat_stasis_core) {
            matByName.mat_stasis_core.color.set(g);
            setDayEmissive(matByName.mat_stasis_core, g, 0.45);
            setNightEmissive(matByName.mat_stasis_core, g, 1.55);
        }
    });

    // 1. Primary Watch Case (Lathe around +Y rotated +90 deg X so +Y maps to +Z)
    const halfD = L.caseD * 0.5;
    const caseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -halfD * 0.92],
        [L.rCase * 0.72, -halfD * 0.92],
        [L.rCase * 0.90, -halfD * 0.72],
        [L.rCase, -halfD * 0.30],
        [L.rCase * 1.03, 0],
        [L.rCase, halfD * 0.30],
        [L.rCase * 0.92, halfD * 0.74],
        [L.rBezelInner, halfD * 0.84],
        [L.rBezelInner, halfD * 0.34],
        [0, halfD * 0.34]
    ], 28));
    const caseMesh = markNamedPart(makeMesh('watch_case_body', caseGeo, matGold));
    caseMesh.position.set(0, L.caseY, 0);
    caseMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(caseMesh);
    caseGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCase * 0.98, -halfD * 0.24],
        [L.rCase * 1.055, -halfD * 0.16],
        [L.rCase * 1.055, halfD * 0.16],
        [L.rCase * 0.98, halfD * 0.24]
    ], 28));
    const bandMesh = makeMesh('watch_case_band', bandGeo, matTrim);
    bandMesh.position.set(0, L.caseY, 0);
    bandMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(bandMesh);
    bandGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBezelInner * 0.98, halfD * 0.66],
        [L.rCase * 0.94, halfD * 0.66],
        [L.rCase * 0.96, halfD * 0.92],
        [L.rBezelInner * 1.04, halfD * 1.04],
        [L.rBezelInner * 0.98, halfD * 0.96]
    ], 28));
    const bezelMesh = markNamedPart(makeMesh('watch_front_bezel', bezelGeo, matGold));
    bezelMesh.position.set(0, L.caseY, 0);
    bezelMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const backMedallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -halfD * 1.02],
        [L.rCase * 0.68, -halfD * 1.02],
        [L.rCase * 0.74, -halfD * 0.88],
        [0, -halfD * 0.88]
    ], 24));
    const backPlate = makeMesh('watch_back_medallion', backMedallionGeo, matGold);
    backPlate.position.set(0, L.caseY, 0);
    backPlate.rotation.x = Math.PI * 0.5;
    animGroup.add(backPlate);
    backMedallionGeo.dispose();

    mountSurfaceDecal('watch_back_crest_decal', backPlate, matBackDecal, [L.rCase * 1.24, L.rCase * 1.24], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    const dialGeo = makeLatheProfile([
        [0, halfD * 0.30],
        [L.rDial, halfD * 0.30],
        [L.rDial, halfD * 0.44],
        [0, halfD * 0.44]
    ], 24);
    const dialMesh = markNamedPart(makeMesh('watch_dial_plate', dialGeo, matDialPlate));
    dialMesh.position.set(0, L.caseY, 0);
    dialMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(dialMesh);
    dialGeo.dispose();

    mountSurfaceDecal('watch_dial_face_decal', dialMesh, matDialDecal, [L.rDial * 1.84, L.rDial * 1.84], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // 2. Energy Core Pivot (Clock Hands, Escapement Gears & Central Stasis Gem)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.caseY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'z' }
    });

    const gearPts1 = makeCogPoints(10, L.rDial * 0.25, L.rDial * 0.18, 0.48);
    const gearGeo1 = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts1, 0.006 * S, 0.0015 * S, { axis: 'z' }));
    const gear1 = makeMesh('watch_escapement_gear_1', gearGeo1, matGold);
    gear1.position.set(-L.rDial * 0.24, -L.rDial * 0.22, halfD * 0.54);
    corePivot.add(gear1);
    gearGeo1.dispose();

    const gearPts2 = makeCogPoints(8, L.rDial * 0.19, L.rDial * 0.13, 0.46);
    const gearGeo2 = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts2, 0.006 * S, 0.0015 * S, { axis: 'z' }));
    const gear2 = makeMesh('watch_escapement_gear_2', gearGeo2, matTrim);
    gear2.position.set(L.rDial * 0.20, -L.rDial * 0.28, halfD * 0.54);
    corePivot.add(gear2);
    gearGeo2.dispose();

    const hourHandGeo = makeBeveledExtrude([
        [-0.008 * S, -0.014 * S], [0.008 * S, -0.014 * S],
        [0.005 * S, L.rDial * 0.50], [0, L.rDial * 0.60], [-0.005 * S, L.rDial * 0.50]
    ], 0.005 * S, 0.0012 * S, { axis: 'z' });
    const hourHand = makeMesh('watch_hand_hour', hourHandGeo, matTrim);
    hourHand.position.set(0, 0, halfD * 0.66);
    hourHand.rotation.z = -0.65;
    corePivot.add(hourHand);
    hourHandGeo.dispose();

    const minHandGeo = makeBeveledExtrude([
        [-0.006 * S, -0.018 * S], [0.006 * S, -0.018 * S],
        [0.004 * S, L.rDial * 0.72], [0, L.rDial * 0.84], [-0.004 * S, L.rDial * 0.72]
    ], 0.0045 * S, 0.001 * S, { axis: 'z' });
    const minHand = makeMesh('watch_hand_minute', minHandGeo, matGold);
    minHand.position.set(0, 0, halfD * 0.78);
    minHand.rotation.z = 0.82;
    corePivot.add(minHand);
    minHandGeo.dispose();

    const centerGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
    const centerGem = markNamedPart(makeMesh('watch_stasis_core_gem', centerGemGeo, matCore, false));
    centerGem.position.set(0, 0, halfD * 0.88);
    centerGem.scale.set(1.0, 1.0, 0.62);
    corePivot.add(centerGem);
    centerGemGeo.dispose();

    const crystalGeo = makeLatheProfile([
        [0, halfD * 1.24],
        [L.rBezelInner * 0.38, halfD * 1.21],
        [L.rBezelInner * 0.76, halfD * 1.12],
        [L.rBezelInner * 0.99, halfD * 0.94]
    ], 24);
    const crystalMesh = markNamedPart(makeMesh('watch_crystal_dome', crystalGeo, matCrystal, false));
    crystalMesh.position.set(0, L.caseY, 0);
    crystalMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(crystalMesh);
    crystalGeo.dispose();

    // 3. Top Stem, Prismatic Plunger Crown, Bow Loop & Twin Chrono Pushers
    const stemBaseY = L.caseY + L.rCase - 0.012 * S;
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rStem * 1.25, 0], [L.rStem * 1.18, L.stemH * 0.25],
        [L.rStem * 0.86, L.stemH * 0.55], [L.rStem * 1.05, L.stemH], [0, L.stemH]
    ], 16));
    const stemMesh = markNamedPart(makeMesh('watch_crown_stem', stemGeo, matGold));
    stemMesh.position.set(0, stemBaseY, 0);
    animGroup.add(stemMesh);
    stemGeo.dispose();

    const crownPivot = mountPivotAtLocal('crown_pivot', animGroup, [0, stemBaseY + L.stemH - 0.006 * S, 0], {
        role: 'stasis_plunger', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.014 * S, 0] }, defaultOpenRatio: 0
    });
    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCrown * 0.82, 0], [L.rCrown, L.crownH * 0.30],
        [L.rCrown, L.crownH * 0.76], [L.rCrown * 0.72, L.crownH], [0, L.crownH]
    ], 18));
    crownPivot.add(markNamedPart(makeMesh('watch_stasis_crown', crownGeo, matGold)));
    crownGeo.dispose();

    const crownGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));
    const crownGem = makeMesh('watch_crown_gem', crownGemGeo, matCore, false);
    crownGem.position.set(0, L.crownH + 0.005 * S, 0);
    crownGem.scale.set(1.0, 0.70, 1.0);
    crownPivot.add(crownGem);
    crownGemGeo.dispose();

    const bowPts = [];
    const bowCenterY = stemBaseY + L.stemH + L.crownH * 0.58;
    for (let i = 0; i <= 14; i++) {
        const a = -0.18 * Math.PI + (i / 14) * (1.36 * Math.PI);
        bowPts.push([Math.cos(a) * L.bowR, bowCenterY + Math.sin(a) * L.bowR * 0.92, 0]);
    }
    const bowGeo = makeTaperedTube(bowPts, 0.0075 * S, 18, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('watch_top_bow', bowGeo, matGold)));
    bowGeo.dispose();

    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const ang = sgn * 0.58;
        const px = Math.sin(ang) * (L.rCase + 0.004 * S);
        const py = L.caseY + Math.cos(ang) * (L.rCase + 0.004 * S);
        const pusherGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.012 * S], [0.014 * S, -0.012 * S], [0.014 * S, 0.010 * S],
            [0.019 * S, 0.016 * S], [0.018 * S, 0.026 * S], [0, 0.028 * S]
        ], 14));
        const pusher = makeMesh(`watch_chrono_pusher_${tag}`, pusherGeo, matGold);
        pusher.position.set(px, py, 0);
        pusher.rotation.z = -ang;
        animGroup.add(pusher);
        pusherGeo.dispose();
    }

    // 4. Cardinal Rim Claws & Asymmetric Side Fob Charm (Hero Asymmetry)
    const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.032 * S, L.caseD * 1.12, 0.006 * S, 2, 2.3));
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const claw = makeMesh(`watch_bezel_claw_${i + 1}`, clawGeo, matGold);
        claw.position.set(Math.cos(a) * L.rCase * 0.96, L.caseY + Math.sin(a) * L.rCase * 0.96, 0);
        claw.rotation.z = a + Math.PI * 0.5;
        animGroup.add(claw);
    }
    clawGeo.dispose();

    const fobPts = [
        [L.bowR * 0.92, bowCenterY + 0.004 * S, 0],
        [L.bowR * 1.24, bowCenterY - 0.026 * S, 0.010 * S],
        [L.rCase * 0.78, L.caseY + L.rCase * 0.62, 0.014 * S]
    ];
    const fobRibbonGeo = makeTaperedTube(fobPts, [0.007 * S, 0.010 * S, 0.013 * S], 10, 6, {
        profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1]
    });
    animGroup.add(makeMesh('watch_fob_ribbon', fobRibbonGeo, matVelvet));
    fobRibbonGeo.dispose();

    const fobCharmGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
    const fobCharm = makeMesh('watch_fob_charm', fobCharmGeo, matCore, false);
    fobCharm.position.set(L.rCase * 0.78, L.caseY + L.rCase * 0.54, 0.014 * S);
    fobCharm.scale.set(0.85, 1.30, 0.55);
    animGroup.add(fobCharm);
    fobCharmGeo.dispose();

    // 5. Support Base: Ornate Velvet Plinth Cradle vs Compact Twin Claw Feet
    if (L.hasPlinthCradle) {
        const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBase, 0], [L.rBase, 0.016 * S],
            [L.rBase * 0.88, 0.028 * S], [L.rBase * 0.84, L.baseH], [0, L.baseH]
        ], 24));
        animGroup.add(markNamedPart(makeMesh('cradle_plinth_base', plinthGeo, matTrim)));
        plinthGeo.dispose();

        const trimRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBase * 0.83, L.baseH - 0.010 * S], [L.rBase * 0.90, L.baseH - 0.006 * S],
            [L.rBase * 0.90, L.baseH + 0.006 * S], [L.rBase * 0.80, L.baseH + 0.006 * S]
        ], 24));
        animGroup.add(makeMesh('cradle_gold_collar', trimRingGeo, matGold));
        trimRingGeo.dispose();

        const padGeo = makeLatheProfile([
            [0, L.baseH - 0.004 * S], [L.rBase * 0.78, L.baseH - 0.004 * S],
            [L.rBase * 0.74, L.baseH + 0.014 * S], [0, L.baseH + 0.018 * S]
        ], 20);
        animGroup.add(makeMesh('cradle_velvet_pad', padGeo, matVelvet));
        padGeo.dispose();

        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const bracketPts = [
                [sgn * L.rBase * 0.62, L.baseH - 0.006 * S, 0],
                [sgn * L.rCase * 0.76, L.baseH + 0.036 * S, 0],
                [sgn * L.rCase * 0.94, L.caseY - L.rCase * 0.34, 0]
            ];
            const bracketGeo = makeTaperedTube(bracketPts, [0.016 * S, 0.013 * S, 0.010 * S], 10, 8, {
                profile: 'strap', aspect: 0.75, normalHint: [0, 0, 1]
            });
            animGroup.add(makeMesh(`cradle_arm_${tag}`, bracketGeo, matGold));
            bracketGeo.dispose();
        }

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.026 * S, 0.014 * S, 0.004 * S, 2, 2.3));
        const plaque = makeMesh('cradle_front_plaque', plaqueGeo, matGold);
        plaque.position.set(0, L.baseH * 0.48, L.rBase * 0.88);
        animGroup.add(plaque);
        plaqueGeo.dispose();
    } else {
        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.095 * S, 0.008 * S, 2, 2.3));
            const foot = makeMesh(`stand_claw_foot_${tag}`, footGeo, matGold);
            foot.position.set(sgn * L.rCase * 0.56, 0.013 * S, 0);
            animGroup.add(foot);
            footGeo.dispose();

            const strutPts = [
                [sgn * L.rCase * 0.56, 0.018 * S, 0],
                [sgn * L.rCase * 0.68, L.caseY - L.rCase * 0.66, 0]
            ];
            const strutGeo = makeTaperedTube(strutPts, [0.014 * S, 0.012 * S], 6, 8, { profile: 'round' });
            animGroup.add(makeMesh(`stand_claw_strut_${tag}`, strutGeo, matTrim));
            strutGeo.dispose();
        }
        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCase * 1.12, 0.016 * S, 0.028 * S, 0.005 * S, 2, 2.3));
        const bar = makeMesh('stand_crossbar', barGeo, matTrim);
        bar.position.set(0, 0.014 * S, 0);
        animGroup.add(bar);
        barGeo.dispose();
    }

    // 6. Dual Orbiting Stasis Astrolabe Rings (Strict Anti-Clipping Clearance >= 0.025*S)
    if (L.hasOrbitRings) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.caseY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_tilt_offset', { rot: [0.22, 0, 0.14] });
        const ring1Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRing1, -0.006 * S], [L.rRing1 + 0.012 * S, -0.008 * S],
            [L.rRing1 + 0.012 * S, 0.008 * S], [L.rRing1, 0.006 * S], [L.rRing1, -0.006 * S]
        ], 32));
        const ring1Mesh = markNamedPart(makeMesh('stasis_orbit_ring_inner', ring1Geo, matRing));
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        const shardGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5) * Math.PI;
            const shard = makeMesh(`stasis_ring_gem_${i + 1}`, shardGeo, matCore, false);
            shard.position.set(Math.cos(a) * (L.rRing1 + 0.006 * S), 0, Math.sin(a) * (L.rRing1 + 0.006 * S));
            shard.scale.set(0.85, 1.35, 0.85);
            shard.userData.allowFloat = true;
            ring1Offset.add(shard);
        }

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.caseY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -10, spinAxis: 'y' }
        });
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_tilt_offset', { rot: [-0.24, 0, -0.18] });
        const ring2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRing2, -0.0045 * S], [L.rRing2 + 0.009 * S, -0.0055 * S],
            [L.rRing2 + 0.009 * S, 0.0055 * S], [L.rRing2, 0.0045 * S], [L.rRing2, -0.0045 * S]
        ], 36));
        const ring2Mesh = markNamedPart(makeMesh('stasis_orbit_ring_outer', ring2Geo, matRing));
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();

        for (let i = 0; i < 2; i++) {
            const a = i * Math.PI + Math.PI * 0.25;
            const node = makeMesh(`stasis_outer_node_${i + 1}`, shardGeo, matCore, false);
            node.position.set(Math.cos(a) * (L.rRing2 + 0.005 * S), 0, Math.sin(a) * (L.rRing2 + 0.005 * S));
            node.scale.set(0.75, 1.25, 0.75);
            node.userData.allowFloat = true;
            ring2Offset.add(node);
        }
        shardGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.caseY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_stopwatch_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}