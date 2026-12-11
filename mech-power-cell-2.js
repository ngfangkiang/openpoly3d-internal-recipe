// Asset: mech_power_cell | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Role: Sci-Fi Mech Power Cell Pickup (handheld_showcase | core_pivot | 512px Telemetry)
export const meta = {
    id: 'mech_power_cell',
    name: 'Mech Power Cell',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'energy_recharge', 'mech_module'],
    sceneTags: ['mech', 'power_cell', 'battery', 'energy', 'scifi', 'pickup', 'powerup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_cyan', options: ['tactical_cyan', 'reactor_amber', 'overdrive_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chargeLevel: { type: 'number', group: 'proportion', default: 0.80, min: 0.25, max: 1.0, step: 0.05 },
        cellHeight: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.02 },
        hasArmorCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Cyan Cell', values: { colorway: 'tactical_cyan', accentColor: '', chargeLevel: 0.80, cellHeight: 0.44, hasArmorCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Cell', values: { colorway: 'tactical_cyan', accentColor: '', chargeLevel: 0.35, cellHeight: 0.34, hasArmorCage: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Heavy Reactor Core', values: { colorway: 'reactor_amber', accentColor: '', chargeLevel: 1.0, cellHeight: 0.56, hasArmorCage: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Active Night Surge', values: { colorway: 'tactical_cyan', accentColor: '#00E5FF', chargeLevel: 0.90, cellHeight: 0.46, hasArmorCage: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unarmored Overdrive', values: { colorway: 'overdrive_crimson', accentColor: '#FF3B6B', chargeLevel: 0.65, cellHeight: 0.42, hasArmorCage: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mech_repair_kit', 'plasma_shield_booster', 'heavy_mech_bay_charger', 'tactical_ammo_canister'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_cyan', 'reactor_amber', 'overdrive_crimson'], 'tactical_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chargeLevel = clamp(options.chargeLevel, 0.25, 1.0, 0.80);
    const cellHeight = clamp(options.cellHeight, 0.34, 0.56, 0.44);
    const hasArmorCage = options.hasArmorCage !== undefined ? Boolean(options.hasArmorCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, chargeLevel, cellHeight, hasArmorCage, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        tactical_cyan: { hull: '#DCE4EC', frame: '#3A414A', core: '#00E5FF', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#2B3038' },
        reactor_amber: { hull: '#E5B84B', frame: '#3A414A', core: '#FF9E2C', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#2B3038' },
        overdrive_crimson: { hull: '#C93B4B', frame: '#333942', core: '#FF3B6B', metal: '#B8C4D0', brass: '#E2B454', rubber: '#262B32' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_cyan;
    const coreHex = resolveHex(accentColor, pal.core);

    const footH = 0.022 * S;
    const baseH = 0.068 * S;
    const collarH = 0.026 * S;
    const capH = 0.056 * S;
    const baseBotY = footH * 0.55;
    const baseTopY = baseBotY + baseH;
    const coreBotY = baseTopY + collarH - 0.008 * S;
    const totalBodyH = cellHeight * S;
    const coreH = Math.max(0.14 * S, totalBodyH - (baseBotY + baseH + collarH * 2 + capH - 0.024 * S));
    const coreTopY = coreBotY + coreH;
    const coreMidY = (coreBotY + coreTopY) * 0.5;
    const upperCollarTopY = coreTopY + collarH - 0.008 * S;
    const capBotY = upperCollarTopY - 0.008 * S;
    const capTopY = capBotY + capH;

    const L = strictLayout({
        S, footH, baseH, collarH, capH,
        baseBotY, baseTopY, coreBotY, coreH, coreTopY, coreMidY,
        upperCollarTopY, capBotY, capTopY,
        rBase: 0.118 * S, rCollar: 0.110 * S, rGlass: 0.094 * S, rCore: 0.072 * S,
        rCoil: 0.082 * S, rRod: 0.017 * S, rCap: 0.114 * S, rGauge: 0.048 * S,
        rPillarOrbit: 0.109 * S, rPillar: 0.014 * S, rBolt: 0.009 * S, rTerm: 0.013 * S,
        rPipe: 0.010 * S, rHandle: 0.012 * S
    });

    const matHull = makeMat('mat_cell_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.08,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matFrame = makeMat('mat_cell_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.56, metalness: 0.14,
        microKind: 'carbon_weave', weathering: 'subtle'
    });
    const matRubber = makeMat('mat_cell_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_cell_steel', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_cell_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_cell_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.09, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_cell_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.05,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const pctText = `${Math.round(chargeLevel * 100)}%`;
    const matDecalFront = makeCanvasDecal('mat_cell_decal_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#141A22';
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 24);
        ctx.fill();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 8;
        ctx.stroke();

        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('PWR-CELL MK4', 44, 88, w - 88);

        ctx.fillStyle = coreHex;
        ctx.font = 'bold 92px monospace';
        ctx.fillText(pctText, 44, 198, w - 88);

        const bars = 8;
        const lit = Math.max(1, Math.round(chargeLevel * bars));
        const barW = (w - 116) / bars;
        for (let i = 0; i < bars; i++) {
            ctx.fillStyle = i < lit ? coreHex : '#2A3340';
            ctx.fillRect(44 + i * (barW + 4), 240, barW - 4, 86);
        }

        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('480V // HIGH-OUTPUT', 44, 392, w - 88);
        ctx.fillStyle = '#6C7A8C';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('SYNC-LOCK READY', 44, 444, w - 88);
    }, {
        width: 512, height: 512, roughness: 0.22, metalness: 0.05, transparent: true,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.55 : 0.16,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.16,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    const matDecalGauge = makeCanvasDecal('mat_cell_decal_gauge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#18202A';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.stroke();

        const startA = Math.PI * 0.75;
        const sweepA = Math.PI * 1.5;
        ctx.strokeStyle = '#2C3746';
        ctx.lineWidth = 22;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.72, startA, startA + sweepA);
        ctx.stroke();

        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 22;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.72, startA, startA + sweepA * chargeLevel);
        ctx.stroke();

        const needleA = startA + sweepA * chargeLevel;
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(needleA) * rad * 0.62, cy + Math.sin(needleA) * rad * 0.62);
        ctx.stroke();

        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#DCE4EC';
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(pctText, cx, cy + rad * 0.56, rad * 1.1);
    }, {
        width: 256, height: 256, roughness: 0.18, metalness: 0.08,
        transparent: true, clipCircle: true,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.45 : 0.12,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.12,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });

    const matDecalBack = makeCanvasDecal('mat_cell_decal_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#242A32';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#D4A24C';
        for (let i = -2; i < 10; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 44, 10);
            ctx.lineTo(i * 44 + 22, 10);
            ctx.lineTo(i * 44 - 18, 66);
            ctx.lineTo(i * 44 - 40, 66);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#DCE4EC';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('CAUTION: PLASMA', w * 0.5, 134, w - 40);
        ctx.fillStyle = '#8FA0B2';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('SN-0482-MECH', w * 0.5, 188, w - 40);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.06, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_cyan;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_cell_hull) matByName.mat_cell_hull.color.set(p.hull);
        if (matByName.mat_cell_frame) matByName.mat_cell_frame.color.set(p.frame);
        if (matByName.mat_cell_brass) matByName.mat_cell_brass.color.set(p.brass);
        if (matByName.mat_cell_core) {
            matByName.mat_cell_core.color.set(g);
            setDayEmissive(matByName.mat_cell_core, g, 0.42);
            setNightEmissive(matByName.mat_cell_core, g, 1.45);
        }
        if (matByName.mat_cell_decal_front) {
            setDayEmissive(matByName.mat_cell_decal_front, g, 0.16);
            setNightEmissive(matByName.mat_cell_decal_front, g, 0.55);
        }
        if (matByName.mat_cell_decal_gauge) {
            setDayEmissive(matByName.mat_cell_decal_gauge, g, 0.12);
            setNightEmissive(matByName.mat_cell_decal_gauge, g, 0.45);
        }
    });

    // 1. Base Plinth, Docking Coupler & 4 Rubber Shock Feet
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBase * 2.0, L.baseH, L.rBase * 2.0, 0.022 * S, 2, 3.2));
    const plinthMesh = markNamedPart(makeMesh('cell_base_plinth', plinthGeo, matHull));
    plinthMesh.position.set(0, L.baseBotY + L.baseH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const couplerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseBotY - 0.008 * S], [L.rBase * 0.62, L.baseBotY - 0.008 * S],
        [L.rBase * 0.68, L.baseBotY + 0.012 * S], [0, L.baseBotY + 0.012 * S]
    ], 16));
    animGroup.add(makeMesh('cell_base_coupler_ring', couplerGeo, matBrass));
    couplerGeo.dispose();

    const footGeo = makeRoundedBox(0.052 * S, L.footH, 0.052 * S, 0.008 * S, 1, 2.4);
    const footOff = L.rBase * 0.68;
    for (const [idx, fx, fz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const foot = makeMesh(`cell_rubber_foot_${idx}`, footGeo, matRubber);
        foot.position.set(fx * footOff, L.footH * 0.5, fz * footOff);
        animGroup.add(foot);
    }
    footGeo.dispose();

    // 2. Lower & Upper Containment Collars
    const lowerCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseTopY - 0.010 * S], [L.rCollar, L.baseTopY - 0.010 * S],
        [L.rCollar * 0.96, L.baseTopY + L.collarH], [0, L.baseTopY + L.collarH]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('cell_lower_collar', lowerCollarGeo, matFrame)));
    lowerCollarGeo.dispose();

    const upperCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.coreTopY - 0.010 * S], [L.rCollar * 0.96, L.coreTopY - 0.010 * S],
        [L.rCollar, L.upperCollarTopY], [0, L.upperCollarTopY]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('cell_upper_collar', upperCollarGeo, matFrame)));
    upperCollarGeo.dispose();

    // 3. Outer Containment Glass Sleeve
    const glassGeo = makeLatheProfile([
        [0, L.coreBotY], [L.rGlass, L.coreBotY],
        [L.rGlass, L.coreTopY], [0, L.coreTopY]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('cell_glass_sleeve', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // 4. Energy Core Pivot (core_pivot) — Opaque Plasma Column + Induction Rod & Coils
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreMidY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y' }
    });

    const plasmaBotLocal = -L.coreH * 0.5 + 0.016 * S;
    const plasmaSpanH = Math.max(0.03 * S, (L.coreH - 0.032 * S) * chargeLevel);
    const plasmaTopLocal = plasmaBotLocal + plasmaSpanH;
    const plasmaGeo = makeLatheProfile([
        [0, plasmaBotLocal], [L.rCore * 0.94, plasmaBotLocal],
        [L.rCore, plasmaBotLocal + plasmaSpanH * 0.15],
        [L.rCore, plasmaTopLocal - plasmaSpanH * 0.10],
        [L.rCore * 0.90, plasmaTopLocal], [0, plasmaTopLocal]
    ], 20);
    corePivot.add(markNamedPart(makeMesh('core_plasma_column', plasmaGeo, matCore, false)));
    plasmaGeo.dispose();

    const meniscusGeo = makeLatheProfile([
        [0, plasmaTopLocal - 0.004 * S], [L.rCore * 0.96, plasmaTopLocal - 0.002 * S],
        [L.rCore * 0.84, plasmaTopLocal + 0.008 * S], [0, plasmaTopLocal + 0.008 * S]
    ], 18);
    corePivot.add(makeMesh('core_plasma_meniscus', meniscusGeo, matCore, false));
    meniscusGeo.dispose();

    const rodGeo = makeLatheProfile([
        [0, -L.coreH * 0.5 - 0.006 * S], [L.rRod, -L.coreH * 0.5 - 0.006 * S],
        [L.rRod, L.coreH * 0.5 + 0.006 * S], [0, L.coreH * 0.5 + 0.006 * S]
    ], 12);
    corePivot.add(makeMesh('core_induction_rod', rodGeo, matSteel, false));
    rodGeo.dispose();

    const coilGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCore * 0.88, -0.007 * S], [L.rCoil, -0.005 * S],
        [L.rCoil, 0.005 * S], [L.rCore * 0.88, 0.007 * S]
    ], 20));
    for (let i = 0; i < 3; i++) {
        const cy = -L.coreH * 0.30 + i * (L.coreH * 0.30);
        const coil = makeMesh(`core_coil_ring_${i + 1}`, coilGeo, matBrass, false);
        coil.position.set(0, cy, 0);
        corePivot.add(coil);
    }
    coilGeo.dispose();

    // 5. Top Armor Cap, Recessed Circular Gauge Dial & High-Voltage Terminals
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCap * 2.0, L.capH, L.rCap * 2.0, 0.020 * S, 2, 3.2));
    const capMesh = markNamedPart(makeMesh('cell_top_cap', capGeo, matHull));
    capMesh.position.set(0, L.capBotY + L.capH * 0.5, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    const gaugeBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.capTopY - 0.004 * S], [L.rGauge * 1.12, L.capTopY - 0.004 * S],
        [L.rGauge * 1.04, L.capTopY + 0.014 * S], [0, L.capTopY + 0.014 * S]
    ], 20));
    const gaugeBezel = markNamedPart(makeMesh('cell_top_gauge_bezel', gaugeBezelGeo, matFrame));
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    mountSurfaceDecal('cell_top_gauge_dial', gaugeBezel, matDecalGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const termPostGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rTerm * 1.25, 0], [L.rTerm * 1.25, 0.008 * S],
        [L.rTerm, 0.010 * S], [L.rTerm * 0.92, 0.032 * S], [0, 0.034 * S]
    ], 12));
    const termNutGeo = makeLatheProfile([
        [0, 0], [L.rTerm * 1.48, 0], [L.rTerm * 1.48, 0.010 * S], [0, 0.010 * S]
    ], 6);
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
        const post = makeMesh(`cell_terminal_post_${tag}`, termPostGeo, matBrass);
        post.position.set(sx * L.rCap * 0.62, L.capTopY - 0.006 * S, L.rCap * 0.44);
        animGroup.add(post);
        const nut = makeMesh(`cell_terminal_nut_${tag}`, termNutGeo, matSteel);
        nut.position.set(sx * L.rCap * 0.62, L.capTopY + 0.006 * S, L.rCap * 0.44);
        animGroup.add(nut);
    }
    termPostGeo.dispose();
    termNutGeo.dispose();

    // 6. 4 Sculpted Corner Armor Pillars (Strictly Outside rGlass)
    const pillarH = L.capBotY - L.baseTopY + 0.024 * S;
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPillar * 2.0, pillarH, L.rPillar * 2.0, 0.005 * S, 1, 2.8));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const pillar = makeMesh(`cell_corner_pillar_${i + 1}`, pillarGeo, matFrame);
        pillar.position.set(Math.cos(ang) * L.rPillarOrbit, L.coreMidY, Math.sin(ang) * L.rPillarOrbit);
        pillar.rotation.y = Math.PI * 0.25;
        animGroup.add(pillar);
    }
    pillarGeo.dispose();

    // 7. Front Telemetry Console + 512px HUD Decal
    const consoleW = 0.112 * S;
    const consoleH = 0.072 * S;
    const consoleD = 0.042 * S;
    const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(consoleW, consoleH, consoleD, 0.008 * S, 1, 3.0));
    const consoleMesh = markNamedPart(makeMesh('cell_front_console', consoleGeo, matFrame));
    consoleMesh.position.set(0, L.baseBotY + L.baseH * 0.64, L.rBase * 0.94);
    animGroup.add(consoleMesh);
    consoleGeo.dispose();

    mountSurfaceDecal('cell_front_telemetry_decal', consoleMesh, matDecalFront, [consoleW * 0.86, consoleH * 0.82], {
        face: '+z', surfaceOffset: 0.0045
    });

    // 8. Back 3/4 Polish — Rear Heatsink Vent Stack & Serial Warning Decal
    const hsW = 0.116 * S;
    const hsH = L.baseH * 0.86;
    const hsD = 0.036 * S;
    const hsGeo = bakeConvexEdgeHighlight(makeRoundedBox(hsW, hsH, hsD, 0.007 * S, 1, 2.8));
    const hsMesh = markNamedPart(makeMesh('cell_rear_heatsink_housing', hsGeo, matFrame));
    hsMesh.position.set(0, L.baseBotY + L.baseH * 0.54, -L.rBase * 0.94);
    animGroup.add(hsMesh);
    hsGeo.dispose();

    mountSurfaceDecal('cell_rear_serial_decal', hsMesh, matDecalBack, [hsW * 0.82, hsH * 0.78], {
        face: '-z', surfaceOffset: 0.0045
    });

    const finGeo = makeRoundedBox(0.088 * S, 0.009 * S, 0.024 * S, 0.003 * S, 1, 2.4);
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`cell_rear_fin_${i + 1}`, finGeo, matSteel);
        fin.position.set(0, L.capBotY + 0.014 * S + i * 0.014 * S, -L.rCap * 0.98);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 9. Asymmetric Macro Focal Detail — Side Coolant Conduit (-X) & Status LED Bar (+X)
    const pipeX = -(L.rCap + 0.016 * S);
    const pipePts = [
        [-(L.rCap - 0.012 * S), L.capBotY + L.capH * 0.45, 0],
        [pipeX, L.capBotY + L.capH * 0.35, 0],
        [pipeX, L.coreMidY, 0],
        [pipeX, L.baseTopY - 0.016 * S, 0],
        [-(L.rBase - 0.012 * S), L.baseTopY - 0.024 * S, 0]
    ];
    const pipeGeo = makeTaperedTube(pipePts, L.rPipe, 18, 10, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('cell_side_conduit_pipe', pipeGeo, matSteel)));
    pipeGeo.dispose();

    const fitGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.010 * S], [L.rPipe * 1.55, -0.010 * S], [L.rPipe * 1.55, 0.010 * S], [0, 0.010 * S]
    ], 10));
    for (const [fname, fy] of [['top', L.capBotY + L.capH * 0.45], ['bot', L.baseTopY - 0.024 * S]]) {
        const fit = makeMesh(`cell_conduit_fitting_${fname}`, fitGeo, matBrass);
        fit.position.set(-L.rCap * 0.98, fy, 0);
        fit.rotation.z = Math.PI * 0.5;
        animGroup.add(fit);
    }
    fitGeo.dispose();

    const pipGeo = makeRoundedBox(0.012 * S, 0.010 * S, 0.026 * S, 0.003 * S, 1, 2.2);
    for (let i = 0; i < 3; i++) {
        const isLit = (i + 1) / 3 <= chargeLevel + 0.15;
        const pip = makeMesh(`cell_status_pip_${i + 1}`, pipGeo, isLit ? matCore : matRubber, false);
        pip.position.set(L.rCap * 0.99, L.capBotY + 0.014 * S + i * 0.015 * S, 0);
        animGroup.add(pip);
    }
    pipGeo.dispose();

    // 10. Chunky 1.5x Vinyl-Chibi Corner Hex Bolts (Top & Bottom)
    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.009 * S], [0, 0.011 * S]
    ], 6);
    const boltOff = L.rCap * 0.78;
    for (const [idx, bx, bz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const bTop = makeMesh(`cell_bolt_top_${idx}`, boltGeo, matSteel);
        bTop.position.set(bx * boltOff, L.capTopY - 0.003 * S, bz * boltOff);
        animGroup.add(bTop);

        const bBot = makeMesh(`cell_bolt_bot_${idx}`, boltGeo, matSteel);
        bBot.position.set(bx * boltOff, L.baseTopY - 0.003 * S, bz * boltOff);
        animGroup.add(bBot);
    }
    boltGeo.dispose();

    // 11. Structural Knob: Protective Armor Roll-Cage, Carry Handle & Quick-Release Latch
    if (hasArmorCage) {
        const hSpan = L.rCap * 0.76;
        const hTopY = L.capTopY + 0.072 * S;
        const handlePts = [
            [-hSpan, L.capTopY - 0.006 * S, -0.022 * S],
            [-hSpan, hTopY - 0.010 * S, -0.022 * S],
            [-hSpan * 0.65, hTopY, -0.022 * S],
            [hSpan * 0.65, hTopY, -0.022 * S],
            [hSpan, hTopY - 0.010 * S, -0.022 * S],
            [hSpan, L.capTopY - 0.006 * S, -0.022 * S]
        ];
        const handleGeo = makeTaperedTube(handlePts, L.rHandle, 22, 10, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('cell_carry_handle_arch', handleGeo, matSteel)));
        handleGeo.dispose();

        const gripGeo = makeLatheProfile([
            [0, -hSpan * 0.52], [L.rHandle * 1.48, -hSpan * 0.52],
            [L.rHandle * 1.56, -hSpan * 0.36], [L.rHandle * 1.56, hSpan * 0.36],
            [L.rHandle * 1.48, hSpan * 0.52], [0, hSpan * 0.52]
        ], 12);
        const gripMesh = makeMesh('cell_carry_handle_grip', gripGeo, matRubber);
        gripMesh.position.set(0, hTopY, -0.022 * S);
        gripMesh.rotation.z = Math.PI * 0.5;
        animGroup.add(gripMesh);
        gripGeo.dispose();

        const brkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, 0.034 * S, 0.005 * S, 1, 2.6));
        for (const [tag, sx] of [['l', 1], ['r', -1]]) {
            const brk = makeMesh(`cell_handle_bracket_${tag}`, brkGeo, matFrame);
            brk.position.set(sx * hSpan, L.capTopY + 0.004 * S, -0.022 * S);
            animGroup.add(brk);
        }
        brkGeo.dispose();

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.036 * S, 0.005 * S, 1, 2.5));
        for (const [tag, sx] of [['l', 1], ['r', -1]]) {
            const rIn = L.rCap * 0.94;
            const rOut = L.rGlass + 0.048 * S;
            const barPts = [
                [sx * rIn, L.capBotY + L.capH * 0.45, 0.038 * S],
                [sx * rOut, L.coreTopY - 0.012 * S, 0.038 * S],
                [sx * (rOut + 0.006 * S), L.coreMidY, 0.038 * S],
                [sx * rOut, L.coreBotY + 0.012 * S, 0.038 * S],
                [sx * rIn, L.baseTopY - 0.018 * S, 0.038 * S]
            ];
            const barGeo = makeTaperedTube(barPts, 0.010 * S, 18, 8, { profile: 'round' });
            animGroup.add(makeMesh(`cell_rollbar_${tag}`, barGeo, matFrame));
            barGeo.dispose();

            for (const [ci, cy] of [[1, L.capBotY + L.capH * 0.45], [2, L.baseTopY - 0.018 * S]]) {
                const cl = makeMesh(`cell_rollbar_clamp_${tag}_${ci}`, clampGeo, matBrass);
                cl.position.set(sx * L.rCap * 0.98, cy, 0.038 * S);
                animGroup.add(cl);
            }
        }
        clampGeo.dispose();

        const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, 0.028 * S, 0.005 * S, 1, 2.6));
        const latch = makeMesh('cell_rear_latch_lever', latchGeo, matBrass);
        latch.position.set(0, L.capTopY - 0.010 * S, -L.rCap * 0.96);
        animGroup.add(latch);
        latchGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coreMidY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_mech_power_cell', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}