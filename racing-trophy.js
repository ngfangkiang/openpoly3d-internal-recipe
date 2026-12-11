// Asset: racing_trophy | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Grand Prix Championship Racing Trophy with sculpted chalice, twin aero handles, tire collar, engraved plaque, and optional crossed checkered flags.
export const meta = {
    id: 'racing_trophy',
    name: 'Grand Prix Racing Trophy',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'victory_reward', 'podium_display'],
    sceneTags: ['racing', 'trophy', 'grand_prix', 'cup', 'award', 'motorsport', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        tier: { type: 'select', group: 'style', default: 'gold_champion', options: ['gold_champion', 'silver_podium', 'carbon_apex'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasCheckeredFlags: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Grand Prix Gold', values: { tier: 'gold_champion', accentColor: '', cupHeight: 1.0, hasCheckeredFlags: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sprint Podium Cup', values: { tier: 'silver_podium', accentColor: '', cupHeight: 0.85, hasCheckeredFlags: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'World Champion Grand', values: { tier: 'gold_champion', accentColor: '#FF9E2C', cupHeight: 1.18, hasCheckeredFlags: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Circuit Apex', values: { tier: 'carbon_apex', accentColor: '#00E5FF', cupHeight: 1.05, hasCheckeredFlags: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Classic Silver Chalice', values: { tier: 'silver_podium', accentColor: '#C93B4B', cupHeight: 0.95, hasCheckeredFlags: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['checkered_racing_flag', 'podium_winner_stand', 'champagne_victory_bottle', 'motorsport_racing_helmet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const tier = pick(options.tier, ['gold_champion', 'silver_podium', 'carbon_apex'], 'gold_champion');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupHeight = clamp(options.cupHeight, 0.85, 1.18, 1.0);
    const hasCheckeredFlags = options.hasCheckeredFlags !== undefined ? Boolean(options.hasCheckeredFlags) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ tier, accentColor, cupHeight, hasCheckeredFlags, nightMode, scale: S });

    const rarityMap = { gold_champion: 'legendary', silver_podium: 'rare', carbon_apex: 'epic' };
    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: rarityMap[tier] || 'legendary'
    });

    const PALETTES = {
        gold_champion: { cup: '#D9A74A', trim: '#8F6424', plinth: '#543420', enamel: '#C93B4B', glow: '#FF9E2C', plaqueBg: '#231710', plaqueInk: '#F6D379' },
        silver_podium: { cup: '#C6D0DA', trim: '#4A5564', plinth: '#2F3540', enamel: '#2F6FD6', glow: '#66D9FF', plaqueBg: '#171C24', plaqueInk: '#E6EFF8' },
        carbon_apex: { cup: '#5B6472', trim: '#D4A24C', plinth: '#22262E', enamel: '#C93B4B', glow: '#00E5FF', plaqueBg: '#12161E', plaqueInk: '#00E5FF' }
    };
    const pal = PALETTES[tier] || PALETTES.gold_champion;
    const glowHex = resolveHex(accentColor, pal.glow);
    const enamelHex = resolveHex(accentColor, pal.enamel);

    const plinthH = 0.092 * S;
    const tier2H = 0.030 * S;
    const padH = 0.010 * S;
    const plinthTopY = padH + plinthH + tier2H - 0.008 * S;
    const stemBaseY = plinthTopY + 0.022 * S;
    const stemH = 0.095 * S * cupHeight;
    const cupBaseY = stemBaseY + stemH - 0.008 * S;
    const cupH = 0.215 * S * cupHeight;
    const cupTopY = cupBaseY + cupH;

    const L = strictLayout({
        S, cupHeight, hasCheckeredFlags,
        padH, plinthW: 0.232 * S, plinthH, plinthD: 0.186 * S,
        tier2W: 0.192 * S, tier2H, tier2D: 0.148 * S,
        plinthTopY, rTireCollar: 0.068 * S, tireCollarH: 0.036 * S,
        stemBaseY, stemH, rStemMid: 0.028 * S,
        cupBaseY, cupH, cupTopY,
        rCupBot: 0.044 * S, rCupBelly: 0.104 * S, rCupRim: 0.120 * S, rCupInner: 0.102 * S,
        coreY: cupTopY + 0.028 * S
    });

    const matCup = makeMat('mat_trophy_cup', 'metal_hardware', {
        color: pal.cup, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.45
    });
    const matTrim = makeMat('mat_trophy_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matPlinth = makeMat('mat_trophy_plinth', 'wood_natural', {
        color: pal.plinth, roughness: 0.74, metalness: 0.04,
        microKind: tier === 'carbon_apex' ? 'carbon_weave' : 'wood'
    });
    const matRubber = makeMat('mat_trophy_rubber', 'primary_surface', {
        color: '#23272E', roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
    });
    const matEnamel = makeMat('mat_trophy_enamel', 'cloth_accent', {
        color: enamelHex, roughness: 0.44, metalness: 0.08
    });
    const matCore = makeMat('mat_trophy_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_trophy_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.plaqueBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.plaqueInk;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.plaqueInk;
        ctx2d.font = 'bold 48px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GRAND PRIX', w * 0.5, h * 0.38, w - 64);
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fillText('CHAMPION · #1', w * 0.5, h * 0.72, w - 64);
    }, {
        width: 512, height: 192, transparent: false, roughness: 0.30, metalness: 0.45,
        dayEmissive: pal.plaqueInk, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    const matMedallion = makeCanvasDecal('mat_trophy_crest_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx2d.fillStyle = '#181C24';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        const cols = 6, cell = (r * 1.45) / cols;
        const ox = cx - (cols * cell) * 0.5, oy = cy - (cols * cell) * 0.5;
        ctx2d.save();
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.80, 0, Math.PI * 2);
        ctx2d.clip();
        for (let gy = 0; gy < cols; gy++) {
            for (let gx = 0; gx < cols; gx++) {
                ctx2d.fillStyle = (gx + gy) % 2 === 0 ? '#FFF6E5' : '#1E232B';
                ctx2d.fillRect(ox + gx * cell, oy + gy * cell, cell + 1, cell + 1);
            }
        }
        ctx2d.restore();
        ctx2d.strokeStyle = pal.cup;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = enamelHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.34, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('1', cx, cy + 3, r * 0.55);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.25 });

    const matFlag = makeCanvasDecal('mat_trophy_flag_decal', (ctx2d, w, h) => {
        const cols = 6, rows = 4;
        const cw = w / cols, ch = h / rows;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                ctx2d.fillStyle = (r + c) % 2 === 0 ? '#FFF6E5' : '#20252E';
                ctx2d.fillRect(c * cw, r * ch, cw + 1, ch + 1);
            }
        }
        ctx2d.strokeStyle = enamelHex;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(7, 7, w - 14, h - 14);
    }, { width: 256, height: 192, transparent: false, doubleSide: true, roughness: 0.62, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.tier] || PALETTES.gold_champion;
        const g = rHex(applied.accentColor, p.glow);
        const e = rHex(applied.accentColor, p.enamel);
        if (matByName.mat_trophy_cup) matByName.mat_trophy_cup.color.set(p.cup);
        if (matByName.mat_trophy_trim) matByName.mat_trophy_trim.color.set(p.trim);
        if (matByName.mat_trophy_plinth) matByName.mat_trophy_plinth.color.set(p.plinth);
        if (matByName.mat_trophy_enamel) matByName.mat_trophy_enamel.color.set(e);
        if (matByName.mat_trophy_core) {
            matByName.mat_trophy_core.color.set(g);
            setDayEmissive(matByName.mat_trophy_core, g, 0.30);
            setNightEmissive(matByName.mat_trophy_core, g, 1.45);
        }
        if (matByName.mat_trophy_plaque_decal) {
            setDayEmissive(matByName.mat_trophy_plaque_decal, p.plaqueInk, 0.08);
            setNightEmissive(matByName.mat_trophy_plaque_decal, g, 0.65);
        }
    });

    const makeCirclePts = (r, segs) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    const makeStarPts = (rOuter, rInner, spikes) => {
        const pts = [];
        for (let i = 0; i < spikes * 2; i++) {
            const r = i % 2 === 0 ? rOuter : rInner;
            const a = (i / (spikes * 2)) * Math.PI * 2 + Math.PI * 0.5;
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    // 1. Plinth & Base Hardware
    const padGeo = makeRoundedBox(L.plinthW * 0.90, L.padH, L.plinthD * 0.90, 0.004 * S, 2, 2.3);
    const padMesh = makeMesh('trophy_rubber_pad', padGeo, matRubber);
    padMesh.position.set(0, L.padH * 0.5, 0);
    animGroup.add(padMesh);
    padGeo.dispose();

    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 3, 2.4);
    const plinthMain = markNamedPart(makeMesh('trophy_plinth_main', plinthGeo, matPlinth));
    plinthMain.position.set(0, L.padH + L.plinthH * 0.5 - 0.003 * S, 0);
    animGroup.add(plinthMain);
    plinthGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.036 * S, 0.006 * S, 2, 2.3));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`trophy_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
            foot.position.set(sx * (L.plinthW * 0.44), 0.009 * S, sz * (L.plinthD * 0.42));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const tier2Geo = makeRoundedBox(L.tier2W, L.tier2H, L.tier2D, 0.009 * S, 2, 2.4);
    const tier2Mesh = markNamedPart(makeMesh('trophy_plinth_tier2', tier2Geo, matTrim));
    tier2Mesh.position.set(0, L.padH + L.plinthH + L.tier2H * 0.5 - 0.008 * S, 0);
    animGroup.add(tier2Mesh);
    tier2Geo.dispose();

    // Front Engraved Plaque Bezel & Decal
    const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.72, L.plinthH * 0.62, 0.016 * S, 0.005 * S, 2, 2.4));
    const plaqueBezel = markNamedPart(makeMesh('trophy_plaque_bezel', plaqueBezelGeo, matCup));
    mountOnBounds(plaqueBezel, plinthMain, '+z', 0.006 * S, [0, 0, 0], animGroup);
    plaqueBezelGeo.dispose();

    mountSurfaceDecal('trophy_plaque_face', plaqueBezel, matPlaque, [L.plinthW * 0.64, L.plinthH * 0.50], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const riv = makeMesh(`trophy_plaque_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matTrim);
            riv.position.set(sx * (L.plinthW * 0.31), plinthMain.position.y + sy * (L.plinthH * 0.22), L.plinthD * 0.5 + 0.010 * S);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Rear Recessed Serial Plate (back_34 detail)
    const rearPlateGeo = makeRecessedPanel(L.plinthW * 0.56, L.plinthH * 0.52, 0.018 * S, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' });
    const rearPlate = makeMesh('trophy_rear_plate', rearPlateGeo, matTrim);
    mountOnBounds(rearPlate, plinthMain, '-z', 0.006 * S, [0, 0, 0], animGroup);
    rearPlateGeo.dispose();

    // 2. Motorsport Tire Collar & Fluted Stem
    const tireGeo = makeLatheProfile([
        [0, L.plinthTopY - 0.008 * S],
        [L.rTireCollar * 0.88, L.plinthTopY - 0.008 * S],
        [L.rTireCollar, L.plinthTopY + L.tireCollarH * 0.25],
        [L.rTireCollar, L.plinthTopY + L.tireCollarH * 0.75],
        [L.rTireCollar * 0.86, L.plinthTopY + L.tireCollarH],
        [0, L.plinthTopY + L.tireCollarH]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('trophy_tire_collar', tireGeo, matRubber)));
    tireGeo.dispose();

    const treadGeo = makeRoundedBox(0.016 * S, L.tireCollarH * 0.62, 0.012 * S, 0.003 * S, 1, 2.2);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const lug = makeMesh(`trophy_tire_tread_${i + 1}`, treadGeo, matTrim);
        lug.position.set(Math.cos(a) * (L.rTireCollar - 0.001 * S), L.plinthTopY + L.tireCollarH * 0.50, Math.sin(a) * (L.rTireCollar - 0.001 * S));
        lug.rotation.y = -a + Math.PI * 0.5;
        animGroup.add(lug);
    }
    treadGeo.dispose();

    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.stemBaseY],
        [L.rTireCollar * 0.72, L.stemBaseY],
        [L.rTireCollar * 0.58, L.stemBaseY + L.stemH * 0.16],
        [L.rStemMid * 1.10, L.stemBaseY + L.stemH * 0.34],
        [L.rStemMid * 1.48, L.stemBaseY + L.stemH * 0.50],
        [L.rStemMid * 1.02, L.stemBaseY + L.stemH * 0.68],
        [L.rCupBot * 1.28, L.stemBaseY + L.stemH * 0.88],
        [L.rCupBot * 1.12, L.stemBaseY + L.stemH],
        [0, L.stemBaseY + L.stemH]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('trophy_stem_column', stemGeo, matCup)));
    stemGeo.dispose();

    const stemRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rStemMid * 1.38, L.stemBaseY + L.stemH * 0.44],
        [L.rStemMid * 1.66, L.stemBaseY + L.stemH * 0.50],
        [L.rStemMid * 1.38, L.stemBaseY + L.stemH * 0.56]
    ], 16));
    animGroup.add(makeMesh('trophy_stem_waist_ring', stemRingGeo, matEnamel));
    stemRingGeo.dispose();

    // 3. Hero Championship Chalice Cup (Watertight Concave Bowl)
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.cupBaseY],
        [L.rCupBot, L.cupBaseY],
        [L.rCupBelly * 0.84, L.cupBaseY + L.cupH * 0.22],
        [L.rCupBelly, L.cupBaseY + L.cupH * 0.52],
        [L.rCupBelly * 0.96, L.cupBaseY + L.cupH * 0.74],
        [L.rCupRim * 1.03, L.cupBaseY + L.cupH * 0.94],
        [L.rCupRim, L.cupTopY],
        [L.rCupInner, L.cupTopY],
        [L.rCupInner * 0.88, L.cupBaseY + L.cupH * 0.74],
        [L.rCupInner * 0.68, L.cupBaseY + L.cupH * 0.42],
        [0, L.cupBaseY + L.cupH * 0.34]
    ], 22));
    const cupMesh = markNamedPart(makeMesh('trophy_cup_body', cupGeo, matCup));
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const cupBeltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCupBelly * 0.98, L.cupBaseY + L.cupH * 0.44],
        [L.rCupBelly * 1.07, L.cupBaseY + L.cupH * 0.47],
        [L.rCupBelly * 1.07, L.cupBaseY + L.cupH * 0.57],
        [L.rCupBelly * 0.98, L.cupBaseY + L.cupH * 0.60]
    ], 20));
    animGroup.add(makeMesh('trophy_cup_stripe_band', cupBeltGeo, matEnamel));
    cupBeltGeo.dispose();

    const cupRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCupInner * 0.99, L.cupTopY - 0.006 * S],
        [L.rCupRim * 1.07, L.cupTopY - 0.004 * S],
        [L.rCupRim * 1.07, L.cupTopY + 0.010 * S],
        [L.rCupInner * 0.99, L.cupTopY + 0.010 * S]
    ], 22));
    animGroup.add(makeMesh('trophy_cup_lip_crown', cupRimGeo, matTrim));
    cupRimGeo.dispose();

    // Front Checkered Crest Medallion & Rear Cup Emblem
    const rMedallion = 0.042 * S;
    const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCirclePts(rMedallion, 16), 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }));
    const frontBoss = markNamedPart(makeMesh('trophy_front_medallion', medGeo, matTrim));
    frontBoss.position.set(0, L.cupBaseY + L.cupH * 0.52, L.rCupBelly * 1.01);
    animGroup.add(frontBoss);

    mountSurfaceDecal('trophy_crest_decal', frontBoss, matMedallion, [rMedallion * 1.72, rMedallion * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearBoss = makeMesh('trophy_rear_medallion', medGeo, matTrim);
    rearBoss.position.set(0, L.cupBaseY + L.cupH * 0.52, -L.rCupBelly * 1.01);
    animGroup.add(rearBoss);
    medGeo.dispose();

    const rearGemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, 0.012 * S, 0.004 * S, 2, 2.3));
    const rearGem = makeMesh('trophy_rear_emblem_badge', rearGemGeo, matEnamel);
    rearGem.rotation.z = Math.PI * 0.25;
    rearGem.position.set(0, L.cupBaseY + L.cupH * 0.52, -L.rCupBelly * 1.01 - 0.010 * S);
    animGroup.add(rearGem);
    rearGemGeo.dispose();

    // 4. Twin Sweeping Aerodynamic Wing Handles
    const mountLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.026 * S, 0.026 * S, 0.006 * S, 2, 2.3));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pts = [
            [sgn * (L.rCupRim * 0.88), L.cupBaseY + L.cupH * 0.86, 0],
            [sgn * (L.rCupRim + 0.056 * S), L.cupBaseY + L.cupH * 0.96, 0],
            [sgn * (L.rCupRim + 0.068 * S), L.cupBaseY + L.cupH * 0.62, 0],
            [sgn * (L.rCupBelly + 0.032 * S), L.cupBaseY + L.cupH * 0.30, 0],
            [sgn * (L.rCupBot + 0.012 * S), L.cupBaseY + L.cupH * 0.16, 0]
        ];
        const handleGeo = makeTaperedTube(pts, [0.013 * S, 0.015 * S, 0.013 * S, 0.011 * S, 0.012 * S], 16, 8, {
            profile: 'strap', aspect: 0.55, widthHint: [0, 0, 1]
        });
        animGroup.add(markNamedPart(makeMesh(`trophy_handle_${tag}`, handleGeo, matCup)));
        handleGeo.dispose();

        const lugTop = makeMesh(`trophy_handle_mount_${tag}_top`, mountLugGeo, matTrim);
        lugTop.position.set(sgn * (L.rCupRim * 0.96), L.cupBaseY + L.cupH * 0.86, 0);
        const lugBot = makeMesh(`trophy_handle_mount_${tag}_bot`, mountLugGeo, matTrim);
        lugBot.position.set(sgn * (L.rCupBot + 0.026 * S), L.cupBaseY + L.cupH * 0.17, 0);
        animGroup.add(lugTop, lugBot);
    }
    mountLugGeo.dispose();

    // 5. Inner Cup Pedestal & Spinning Victory Star Core
    const innerPedGeo = makeLatheProfile([
        [0, L.cupBaseY + L.cupH * 0.32],
        [0.032 * S, L.cupBaseY + L.cupH * 0.32],
        [0.018 * S, L.cupBaseY + L.cupH * 0.72],
        [0.026 * S, L.cupBaseY + L.cupH * 0.80],
        [0, L.cupBaseY + L.cupH * 0.80]
    ], 12);
    animGroup.add(makeMesh('trophy_inner_core_stand', innerPedGeo, matTrim));
    innerPedGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.85 }
    }));
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeStarPts(0.056 * S, 0.024 * S, 5), 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }));
    const starMesh = makeMesh('trophy_victory_star', starGeo, matCore, false);
    starMesh.userData.allowFloat = true;
    corePivot.add(starMesh);
    starGeo.dispose();

    const haloGeo = new THREE.TorusGeometry(0.068 * S, 0.0055 * S, 8, 22);
    const haloMesh = makeMesh('trophy_star_halo', haloGeo, matCup, false);
    haloMesh.userData.allowFloat = true;
    corePivot.add(haloMesh);
    haloGeo.dispose();

    // 6. Optional Crossed Checkered Racing Flags (Structure Knob)
    if (hasCheckeredFlags) {
        const sockGeo = makeLatheProfile([
            [0, 0], [0.015 * S, 0], [0.015 * S, 0.028 * S], [0.011 * S, 0.034 * S], [0, 0.034 * S]
        ], 10);
        const finialGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
        const flagClothGeo = makeSubdividedSheet(0.115 * S, 0.078 * S, 0.003 * S, {
            segX: 8, segY: 4, pleatAmp: 0.008 * S, pleatCount: 2, centered: false
        });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tiltZ = -sgn * 0.44;
            const anchorX = sgn * (L.tier2W * 0.34);
            const anchorY = L.plinthTopY - 0.006 * S;
            const anchorZ = -L.tier2D * 0.34;

            const sock = makeMesh(`trophy_flag_socket_${tag}`, sockGeo, matTrim);
            sock.position.set(anchorX, anchorY, anchorZ);
            sock.rotation.z = tiltZ;
            animGroup.add(sock);

            const poleLen = (L.cupTopY - anchorY) + 0.085 * S;
            const tipX = anchorX - Math.sin(tiltZ) * poleLen;
            const tipY = anchorY + Math.cos(tiltZ) * poleLen;
            const poleGeo = makeTaperedTube([
                [anchorX, anchorY + 0.006 * S, anchorZ],
                [tipX, tipY, anchorZ]
            ], [0.0065 * S, 0.0055 * S], 6, 8);
            animGroup.add(markNamedPart(makeMesh(`trophy_flag_pole_${tag}`, poleGeo, matCup)));
            poleGeo.dispose();

            const finial = makeMesh(`trophy_flag_finial_${tag}`, finialGeo, matCup);
            finial.position.set(tipX, tipY + 0.004 * S, anchorZ);
            animGroup.add(finial);

            const cloth = markNamedPart(makeMesh(`trophy_checkered_flag_${tag}`, flagClothGeo, matFlag));
            cloth.receiveShadow = false;
            cloth.position.set(tipX + Math.sin(tiltZ) * 0.012 * S, tipY - Math.cos(tiltZ) * 0.012 * S, anchorZ);
            cloth.rotation.set(0, sgn > 0 ? 0.14 : Math.PI - 0.14, tiltZ);
            animGroup.add(cloth);
        }
        sockGeo.dispose();
        finialGeo.dispose();
        flagClothGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.cupBaseY + L.cupH * 0.35, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_racing_trophy', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}