// Asset: rts_refinery_tower | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Armored RTS resource refinery tower with rotary cooling turbine, recessed ore-intake bay, flanking silos, and flare stack.
// Rig: rotary_mechanism (rotor_pivot + core_pivot) | Sockets: front_entry, roof_mount, port_a, port_b, vfx_exhaust

export const meta = {
    id: 'rts_refinery_tower',
    name: 'RTS Refinery Tower',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'rotary_turbine', 'pipe_ports', 'equippable_sockets'],
    sceneTags: ['rts', 'refinery', 'tower', 'industrial', 'sci_fi', 'base_building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_steel', options: ['vanguard_steel', 'hazard_ochre', 'crimson_dominion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 6.2, min: 5.2, max: 7.4, step: 0.2 },
        hasAuxSilosAndStack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Refinery',
            values: { colorway: 'vanguard_steel', accentColor: '', towerHeight: 6.2, hasAuxSilosAndStack: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Extractor',
            values: { colorway: 'vanguard_steel', accentColor: '', towerHeight: 5.2, hasAuxSilosAndStack: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Mega-Refinery',
            values: { colorway: 'hazard_ochre', accentColor: '', towerHeight: 7.4, hasAuxSilosAndStack: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Overdrive',
            values: { colorway: 'crimson_dominion', accentColor: '#00E5FF', towerHeight: 6.6, hasAuxSilosAndStack: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tall Spire Core',
            values: { colorway: 'hazard_ochre', accentColor: '#FF9E2C', towerHeight: 6.8, hasAuxSilosAndStack: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['rts_ore_harvester', 'rts_power_reactor', 'rts_command_bunker', 'rts_defense_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, mountPivotAtLocal,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_steel', 'hazard_ochre', 'crimson_dominion'], 'vanguard_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 5.2, 7.4, 6.2);
    const hasAuxSilosAndStack = options.hasAuxSilosAndStack !== undefined ? Boolean(options.hasAuxSilosAndStack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasAuxSilosAndStack, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        vanguard_steel: { hull: '#4A6FA5', trim: '#363E4A', concrete: '#757D87', steel: '#B6C2CE', brass: '#D4A24C', glow: '#00E5FF' },
        hazard_ochre: { hull: '#D69A2D', trim: '#343942', concrete: '#787A7E', steel: '#B0BCC8', brass: '#C98A32', glow: '#FF9E2C' },
        crimson_dominion: { hull: '#A83844', trim: '#2F343D', concrete: '#6B727C', steel: '#A8B4C2', brass: '#D4A24C', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalH = towerHeight * S;
    const plinthH = 0.34 * S;
    const collarH = 0.16 * S;
    const shaftBaseY = plinthH + collarH - 0.03 * S;
    const shaftH = totalH * 0.44;
    const deckY = shaftBaseY + shaftH;
    const drumH = totalH * 0.25;
    const drumTopY = deckY + drumH;
    const shroudH = 0.46 * S;
    const rotorY = drumTopY + shroudH * 0.56;

    const L = strictLayout({
        S,
        totalH,
        plinthW: 4.55 * S,
        plinthH,
        plinthD: 4.55 * S,
        collarW: 4.10 * S,
        collarH,
        collarD: 4.10 * S,
        shaftW: 2.38 * S,
        shaftH,
        shaftD: 2.38 * S,
        shaftTaper: 0.88,
        shaftBaseY,
        deckY,
        deckW: 2.66 * S,
        deckH: 0.22 * S,
        deckD: 2.66 * S,
        rDrum: 0.96 * S,
        drumH,
        drumTopY,
        rShroud: 1.12 * S,
        shroudH,
        rotorY,
        rHub: 0.30 * S,
        bladeLen: 0.72 * S,
        rCore: 0.24 * S,
        rSilo: 0.56 * S,
        siloH: shaftH * 0.86,
        siloX: 1.62 * S,
        siloZ: 0.18 * S,
        rStack: 0.32 * S,
        stackH: totalH * 0.84,
        stackX: 1.46 * S,
        stackZ: -1.32 * S,
        hasAuxSilosAndStack
    });

    const matConcrete = makeMat('mat_refinery_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.90,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matHull = makeMat('mat_refinery_hull', 'primary_surface', {
        color: pal.hull,
        roughness: 0.46,
        metalness: 0.16,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_refinery_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.54,
        metalness: 0.34,
        microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_refinery_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_refinery_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.28,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_refinery_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.12,
        metalness: 0.14,
        transparent: true,
        opacity: 0.72,
        depthWrite: false
    });
    const matGlow = makeMat('mat_refinery_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.84, 1.16] });

    const matFactionDecal = makeCanvasDecal('mat_refinery_faction_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
            bgColor: pal.trim,
            primaryColor: pal.brass,
            accentColor: glowHex
        });
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(w * 0.12, h * 0.72, w * 0.76, h * 0.18);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = `bold ${Math.round(h * 0.12)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('REF-01', w * 0.5, h * 0.81, w * 0.68);
    }, { width: 512, height: 512, roughness: 0.40, metalness: 0.16 });

    const matGaugeDecal = makeCanvasDecal('mat_refinery_gauge_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = '#EAE6DA';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#2B313B';
        ctx2d.lineWidth = w * 0.04;
        ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = w * 0.035;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.76, -Math.PI * 0.2, Math.PI * 0.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#1D222A';
        ctx2d.lineWidth = w * 0.03;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + r * 0.58, cy - r * 0.34);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_refinery_hull) matByName.mat_refinery_hull.color.set(p.hull);
        if (matByName.mat_refinery_trim) matByName.mat_refinery_trim.color.set(p.trim);
        if (matByName.mat_refinery_concrete) matByName.mat_refinery_concrete.color.set(p.concrete);
        if (matByName.mat_refinery_steel) matByName.mat_refinery_steel.color.set(p.steel);
        if (matByName.mat_refinery_brass) matByName.mat_refinery_brass.color.set(p.brass);
        if (matByName.mat_refinery_glow) {
            matByName.mat_refinery_glow.color.set(g);
            setDayEmissive(matByName.mat_refinery_glow, g, 0.28);
            setNightEmissive(matByName.mat_refinery_glow, g, 1.55);
        }
    });

    // 1. Stepped Industrial Plinth & Foundation Collar
    const plinth = markNamedPart(makeMesh(
        'refinery_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4)),
        matConcrete
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCollar = markNamedPart(makeMesh(
        'refinery_plinth_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.06 * S, 2, 2.45)),
        matTrim
    ));
    plinthCollar.position.set(0, L.plinthH + L.collarH * 0.5 - 0.015 * S, 0);
    animGroup.add(plinthCollar);

    // 4 Corner Hazard Bollards (clamped strictly inside plinth)
    const bollardGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.06 * S], [0.08 * S, 0.09 * S],
        [0.075 * S, 0.34 * S], [0.05 * S, 0.38 * S], [0, 0.38 * S]
    ], 10);
    const bollardOff = L.plinthW * 0.5 - 0.28 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`plinth_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matBrass);
            b.position.set(sx * bollardOff, L.plinthH - 0.015 * S, sz * bollardOff);
            animGroup.add(b);
        }
    }
    bollardGeo.dispose();

    // 2. Tapered Armored Core Shaft + 4 Corner Buttresses
    const coreShaft = markNamedPart(makeMesh(
        'refinery_core_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.09 * S, 2, 2.4, L.shaftTaper)),
        matHull
    ));
    coreShaft.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(coreShaft);

    const waistBand = makeMesh(
        'refinery_waist_band',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 0.98, 0.24 * S, L.shaftD * 0.98, 0.05 * S, 2, 2.5)),
        matTrim
    );
    waistBand.position.set(0, L.shaftBaseY + L.shaftH * 0.52, 0);
    animGroup.add(waistBand);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, L.shaftH * 0.78, 0.44 * S, 0.05 * S, 2, 2.45, 0.76));
    const buttressCapGeo = makeRoundedBox(0.38 * S, 0.14 * S, 0.38 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bx = sx * (L.shaftW * 0.44);
            const bz = sz * (L.shaftD * 0.44);
            const butt = makeMesh(`core_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matTrim);
            butt.position.set(bx, L.shaftBaseY + L.shaftH * 0.39, bz);
            const cap = makeMesh(`core_buttress_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressCapGeo, matSteel);
            cap.position.set(bx, L.shaftBaseY + L.shaftH * 0.78 + 0.04 * S, bz);
            animGroup.add(butt, cap);
        }
    }
    buttressGeo.dispose();
    buttressCapGeo.dispose();

    // 3. Front Recessed Ore-Intake Bay & Loading Ramp (proud of tapered +Z shaft wall)
    const bayH = 1.56 * S;
    const bayW = 1.48 * S;
    const bayD = 0.44 * S;
    const bayRecess = 0.24 * S;
    const bayBotY = L.shaftBaseY;
    const zWallAtBayBot = L.shaftD * 0.5;
    const bayCenterZ = zWallAtBayBot + bayD * 0.5 - (bayD - bayRecess) + 0.04 * S;

    const intakeBay = markNamedPart(makeMesh(
        'refinery_intake_bay',
        makeRecessedPanel(bayW, bayH, bayD, 0.16 * S, bayRecess, 0.024 * S),
        matTrim
    ));
    intakeBay.position.set(0, bayBotY + bayH * 0.5, bayCenterZ);
    animGroup.add(intakeBay);

    const bayLintel = makeMesh(
        'intake_bay_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(bayW + 0.22 * S, 0.26 * S, bayD + 0.14 * S, 0.04 * S, 2, 2.45)),
        matBrass
    );
    bayLintel.position.set(0, bayBotY + bayH + 0.08 * S, bayCenterZ + 0.05 * S);
    animGroup.add(bayLintel);

    const bayGlowStrip = makeMesh(
        'intake_status_strip',
        makeRoundedBox(bayW * 0.68, 0.08 * S, 0.06 * S, 0.015 * S, 1, 2.5),
        matGlow,
        false
    );
    bayGlowStrip.position.set(0, bayBotY + bayH - 0.14 * S, bayCenterZ + bayD * 0.5 + 0.015 * S);
    animGroup.add(bayGlowStrip);

    const intakeRamp = makeMesh(
        'intake_loading_ramp',
        makeRoundedBox(bayW * 0.86, 0.14 * S, 0.66 * S, 0.03 * S, 2, 2.45),
        matSteel
    );
    intakeRamp.position.set(0, L.plinthH + 0.05 * S, Math.min(L.plinthD * 0.5 - 0.36 * S, bayCenterZ + 0.42 * S));
    intakeRamp.rotation.x = 0.14;
    animGroup.add(intakeRamp);

    mountSurfaceDecal('refinery_front_emblem', intakeBay, matFactionDecal, [0.84 * S, 0.84 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: bayRecess,
        surfaceOffset: 0.008 * S,
        offsetUV: [0, -0.06 * S],
        parent: animGroup
    });

    // 4. Back-3/4 Maintenance Hatch, Radiator Fins & Access Ladder
    const rearHatchH = 1.12 * S;
    const rearHatchD = 0.30 * S;
    const rearHatchRecess = 0.16 * S;
    const rearHatchZ = -(L.shaftD * 0.5 + rearHatchD * 0.5 - (rearHatchD - rearHatchRecess) + 0.04 * S);
    const rearHatch = markNamedPart(makeMesh(
        'refinery_rear_hatch',
        makeRecessedPanel(1.02 * S, rearHatchH, rearHatchD, 0.12 * S, rearHatchRecess, 0.02 * S, { face: '-z' }),
        matTrim
    ));
    rearHatch.position.set(0.24 * S, L.shaftBaseY + rearHatchH * 0.5 + 0.08 * S, rearHatchZ);
    animGroup.add(rearHatch);

    const radFinGeo = makeRoundedBox(0.92 * S, 0.08 * S, 0.18 * S, 0.016 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const finY = L.shaftBaseY + L.shaftH * 0.56 + i * 0.18 * S;
        const tY = (finY - L.shaftBaseY) / L.shaftH;
        const zBack = -(L.shaftD * 0.5 * (1 - (1 - L.shaftTaper) * tY) + 0.06 * S);
        const fin = makeMesh(`rear_radiator_fin_${i + 1}`, radFinGeo, matSteel);
        fin.position.set(0.24 * S, finY, zBack);
        animGroup.add(fin);
    }
    radFinGeo.dispose();

    const ladderX = -0.64 * S;
    const ladderZBot = -(L.shaftD * 0.5 + 0.14 * S);
    const ladderZTop = -(L.shaftD * 0.5 * L.shaftTaper + 0.14 * S);
    for (const dx of [-0.16 * S, 0.16 * S]) {
        makeStrutBetween(
            `rear_ladder_rail_${dx > 0 ? 'l' : 'r'}`,
            [ladderX + dx, L.shaftBaseY + 0.06 * S, ladderZBot],
            [ladderX + dx, L.deckY + 0.04 * S, ladderZTop],
            0.026 * S,
            matSteel,
            { parent: animGroup, embed: 0.02 * S }
        );
    }
    const rungCount = 6;
    for (let r = 0; r < rungCount; r++) {
        const frac = (r + 0.5) / rungCount;
        const ry = L.shaftBaseY + 0.06 * S + frac * (L.deckY - L.shaftBaseY - 0.02 * S);
        const rz = ladderZBot + frac * (ladderZTop - ladderZBot);
        makeStrutBetween(
            `rear_ladder_rung_${r + 1}`,
            [ladderX - 0.16 * S, ry, rz],
            [ladderX + 0.16 * S, ry, rz],
            0.018 * S,
            matBrass,
            { parent: animGroup, embed: 0.015 * S }
        );
    }

    // 5. Mid Catwalk Deck + Bridged Safety Handrails
    const catwalkDeck = markNamedPart(makeMesh(
        'refinery_catwalk_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.05 * S, 2, 2.45)),
        matTrim
    ));
    catwalkDeck.position.set(0, L.deckY + L.deckH * 0.5, 0);
    animGroup.add(catwalkDeck);

    const railH = 0.42 * S;
    const railSpan = L.deckW * 0.5 - 0.12 * S;
    const railYTop = L.deckY + L.deckH + railH;
    const railYMid = L.deckY + L.deckH + railH * 0.5;
    const corners = [
        [railSpan, railSpan],
        [-railSpan, railSpan],
        [-railSpan, -railSpan],
        [railSpan, -railSpan]
    ];
    for (let c = 0; c < 4; c++) {
        const [cx, cz] = corners[c];
        const [nx, nz] = corners[(c + 1) % 4];
        makeStrutBetween(`deck_post_${c + 1}`, [cx, L.deckY + L.deckH - 0.02 * S, cz], [cx, railYTop, cz], 0.032 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
        const mx = (cx + nx) * 0.5, mz = (cz + nz) * 0.5;
        makeStrutBetween(`deck_midpost_${c + 1}`, [mx, L.deckY + L.deckH - 0.02 * S, mz], [mx, railYTop, mz], 0.024 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`deck_rail_top_${c + 1}`, [cx, railYTop, cz], [nx, railYTop, nz], 0.026 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`deck_rail_mid_${c + 1}`, [cx, railYMid, cz], [nx, railYMid, nz], 0.018 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
    }

    // 6. Upper Distillation Drum (Closed Watertight Lathe) + Viewing Ports
    const drumGeo = makeLatheProfile([
        [0, 0],
        [L.rDrum * 1.06, 0],
        [L.rDrum * 1.06, 0.14 * S],
        [L.rDrum, 0.22 * S],
        [L.rDrum * 0.96, L.drumH * 0.52],
        [L.rDrum * 1.04, L.drumH * 0.58],
        [L.rDrum * 1.04, L.drumH * 0.68],
        [L.rDrum * 0.90, L.drumH * 0.78],
        [L.rDrum * 0.86, L.drumH],
        [0, L.drumH]
    ], 18);
    const upperDrum = markNamedPart(makeMesh('refinery_upper_drum', drumGeo, matHull));
    upperDrum.position.set(0, L.deckY + L.deckH - 0.03 * S, 0);
    animGroup.add(upperDrum);

    // Glow sight-glass band on upper drum (4 vertical recessed ports)
    const portFrameGeo = makeRoundedBox(0.30 * S, 0.44 * S, 0.12 * S, 0.025 * S, 1, 2.5);
    const portGlowGeo = makeRoundedBox(0.18 * S, 0.32 * S, 0.06 * S, 0.015 * S, 1, 2.5);
    for (let p = 0; p < 4; p++) {
        const ang = (p * Math.PI) * 0.5;
        const rPort = L.rDrum * 0.97;
        const px = Math.sin(ang) * rPort;
        const pz = Math.cos(ang) * rPort;
        const pf = makeMesh(`drum_sight_frame_${p + 1}`, portFrameGeo, matTrim);
        pf.position.set(px, L.deckY + L.deckH + L.drumH * 0.34, pz);
        pf.rotation.y = ang;
        const pg = makeMesh(`drum_sight_glow_${p + 1}`, portGlowGeo, matGlow, false);
        pg.position.set(Math.sin(ang) * (rPort + 0.04 * S), L.deckY + L.deckH + L.drumH * 0.34, Math.cos(ang) * (rPort + 0.04 * S));
        pg.rotation.y = ang;
        animGroup.add(pf, pg);
    }
    portFrameGeo.dispose();
    portGlowGeo.dispose();

    // 7. Top Shroud Ring + Rotary Cooling Turbine (rotor_pivot) + Energy Core (core_pivot)
    const shroudRimGeo = makeTaperedTube(
        Array.from({ length: 16 }, (_, i) => {
            const a = (i / 16) * Math.PI * 2;
            return [Math.cos(a) * L.rShroud, 0, Math.sin(a) * L.rShroud];
        }),
        0.13 * S,
        24,
        8,
        { closed: true, profile: 'rect', aspect: 1.8 }
    );
    const shroudRing = markNamedPart(makeMesh('turbine_shroud_ring', shroudRimGeo, matTrim));
    shroudRing.position.set(0, L.rotorY, 0);
    animGroup.add(shroudRing);

    for (let s = 0; s < 4; s++) {
        const a = (s * Math.PI) * 0.5 + Math.PI * 0.25;
        makeStrutBetween(
            `shroud_strut_${s + 1}`,
            [Math.cos(a) * L.rDrum * 0.78, L.drumTopY - 0.04 * S, Math.sin(a) * L.rDrum * 0.78],
            [Math.cos(a) * L.rShroud * 0.96, L.rotorY - 0.04 * S, Math.sin(a) * L.rShroud * 0.96],
            0.05 * S,
            matSteel,
            { parent: animGroup, embed: 0.025 * S }
        );
    }

    const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    });

    const hubGeo = makeLatheProfile([
        [0, -0.22 * S], [L.rHub * 0.85, -0.22 * S], [L.rHub, -0.10 * S],
        [L.rHub, 0.14 * S], [L.rHub * 0.76, 0.24 * S], [0, 0.24 * S]
    ], 14);
    const rotorHub = markNamedPart(makeMesh('turbine_rotor_hub', hubGeo, matSteel));
    rotorPivot.add(rotorHub);

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeLen, 0.07 * S, 0.26 * S, 0.02 * S, 2, 2.4));
    for (let b = 0; b < 4; b++) {
        const ang = (b * Math.PI) * 0.5;
        const blade = makeMesh(`turbine_blade_${b + 1}`, bladeGeo, matBrass);
        const rMid = L.rHub * 0.85 + L.bladeLen * 0.5;
        blade.position.set(Math.cos(ang) * rMid, 0, Math.sin(ang) * rMid);
        blade.rotation.set(0.32, -ang, 0);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', rotorPivot, [0, 0.28 * S, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -18, spinAxis: 'y' }
    });
    const coreGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rCore, 0.04 * S], [L.rCore * 0.92, 0.22 * S],
        [L.rCore * 0.55, 0.36 * S], [0, 0.42 * S]
    ], 14);
    const coreCrystal = markNamedPart(makeMesh('refinery_plasma_core', coreGeo, matGlow, false));
    corePivot.add(coreCrystal);

    // 8. Asymmetric Side Control Pod (right-front, -X, +Z, clear of rotor sweep)
    const podX = -(L.shaftW * 0.5 + 0.36 * S);
    const podZ = 0.52 * S;
    const podH = 1.24 * S;
    const controlPod = markNamedPart(makeMesh(
        'refinery_control_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, podH, 0.94 * S, 0.06 * S, 2, 2.45)),
        matHull
    ));
    controlPod.position.set(podX, L.shaftBaseY + podH * 0.5, podZ);
    animGroup.add(controlPod);

    const podGlass = makeMesh(
        'control_pod_viewport',
        makeRoundedBox(0.56 * S, 0.36 * S, 0.14 * S, 0.03 * S, 2, 2.4),
        matGlass,
        false
    );
    podGlass.position.set(podX, L.shaftBaseY + podH * 0.66, podZ + 0.44 * S);
    animGroup.add(podGlass);

    const gaugeCap = makeMesh(
        'control_pod_gauge_bezel',
        makeLatheProfile([[0, 0], [0.17 * S, 0], [0.17 * S, 0.06 * S], [0.14 * S, 0.08 * S], [0, 0.08 * S]], 14),
        matBrass
    );
    gaugeCap.position.set(podX, L.shaftBaseY + podH * 0.30, podZ + 0.46 * S);
    gaugeCap.rotation.x = Math.PI * 0.5;
    animGroup.add(gaugeCap);

    mountSurfaceDecal('control_pod_pressure_gauge', gaugeCap, matGaugeDecal, [0.24 * S, 0.24 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.006 * S,
        parent: animGroup
    });

    const mastTopY = Math.min(L.deckY + 0.85 * S, L.rotorY - 0.35 * S);
    makeStrutBetween(
        'telemetry_antenna_mast',
        [podX - 0.18 * S, L.shaftBaseY + podH - 0.04 * S, podZ - 0.18 * S],
        [podX - 0.18 * S, mastTopY, podZ - 0.18 * S],
        [0.04 * S, 0.02 * S],
        matSteel,
        { parent: animGroup, embed: 0.02 * S }
    );
    const antennaBeacon = makeMesh('telemetry_beacon_tip', makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.04 * S, 1, 2.4), matGlow, false);
    antennaBeacon.position.set(podX - 0.18 * S, mastTopY + 0.04 * S, podZ - 0.18 * S);
    animGroup.add(antennaBeacon);

    // 9. Pipe Manifold Flanges (port_a on +X, port_b on -X)
    const portY = L.shaftBaseY + 0.72 * S;
    const portZ = -0.34 * S;
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.26 * S, 0], [0.26 * S, 0.08 * S], [0.18 * S, 0.10 * S],
        [0.18 * S, 0.26 * S], [0.24 * S, 0.28 * S], [0.24 * S, 0.34 * S], [0, 0.34 * S]
    ], 14);
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const fl = makeMesh(`manifold_flange_${tag}`, flangeGeo, matSteel);
        fl.position.set(sgn * (L.shaftW * 0.46), portY, portZ);
        fl.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(fl);
    }
    flangeGeo.dispose();

    // 10. Conditional Structure Module: Flanking Pressurized Silos + Asymmetric Flare Stack
    let stackTopY = L.drumTopY + 0.48 * S;
    if (L.hasAuxSilosAndStack) {
        const siloGeo = makeLatheProfile([
            [0, 0],
            [L.rSilo * 1.08, 0],
            [L.rSilo * 1.08, 0.16 * S],
            [L.rSilo, 0.24 * S],
            [L.rSilo, L.siloH * 0.78],
            [L.rSilo * 0.92, L.siloH * 0.90],
            [L.rSilo * 0.54, L.siloH * 0.98],
            [0, L.siloH]
        ], 16);
        const siloBandGeo = makeLatheProfile([
            [0, 0], [L.rSilo * 1.06, 0], [L.rSilo * 1.06, 0.12 * S], [0, 0.12 * S]
        ], 16);

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const sx = sgn * L.siloX;
            const sz = side === 'l' ? L.siloZ : -0.68 * S;
            const silo = markNamedPart(makeMesh(`refinery_silo_${side}`, siloGeo, matSteel));
            silo.position.set(sx, L.plinthH - 0.02 * S, sz);
            const band = makeMesh(`silo_band_${side}`, siloBandGeo, matHull);
            band.position.set(sx, L.plinthH + L.siloH * 0.48, sz);
            animGroup.add(silo, band);

            const pipeGeo = makeTaperedTube([
                [sx, L.plinthH + L.siloH - 0.06 * S, sz],
                [sx, L.deckY + 0.22 * S, sz],
                [sgn * (L.rDrum * 0.85), L.deckY + 0.28 * S, sz * 0.35]
            ], 0.11 * S, 14, 10, { capEnds: true });
            const pipe = makeMesh(`silo_transfer_pipe_${side}`, pipeGeo, matBrass);
            animGroup.add(pipe);
        }
        siloGeo.dispose();
        siloBandGeo.dispose();

        // Asymmetric Tall Flare / Exhaust Stack (back-left, strictly outside rotor sweep)
        const stackGeo = makeLatheProfile([
            [0, 0],
            [L.rStack * 1.42, 0],
            [L.rStack * 1.36, 0.36 * S],
            [L.rStack * 1.05, 0.56 * S],
            [L.rStack * 0.82, L.stackH * 0.86],
            [L.rStack * 1.04, L.stackH * 0.91],
            [L.rStack * 1.04, L.stackH * 0.96],
            [L.rStack * 0.78, L.stackH],
            [0, L.stackH]
        ], 14);
        const flareStack = markNamedPart(makeMesh('refinery_flare_stack', stackGeo, matTrim));
        flareStack.position.set(L.stackX, L.plinthH - 0.02 * S, L.stackZ);
        animGroup.add(flareStack);

        stackTopY = L.plinthH - 0.02 * S + L.stackH;
        const flareRing = makeMesh(
            'flare_stack_glow_ring',
            makeLatheProfile([[0, 0], [L.rStack * 1.08, 0], [L.rStack * 1.08, 0.14 * S], [0, 0.14 * S]], 14),
            matGlow,
            false
        );
        flareRing.position.set(L.stackX, stackTopY - 0.24 * S, L.stackZ);
        animGroup.add(flareRing);

        makeStrutBetween(
            'flare_stack_brace_low',
            [L.stackX - 0.14 * S, L.shaftBaseY + L.shaftH * 0.62, L.stackZ + 0.14 * S],
            [L.shaftW * 0.42, L.shaftBaseY + L.shaftH * 0.62, -L.shaftD * 0.42],
            0.065 * S,
            matSteel,
            { parent: animGroup, embed: 0.03 * S }
        );
        makeStrutBetween(
            'flare_stack_brace_high',
            [L.stackX - 0.12 * S, L.deckY + 0.10 * S, L.stackZ + 0.12 * S],
            [L.deckW * 0.44, L.deckY + 0.10 * S, -L.deckD * 0.44],
            0.055 * S,
            matBrass,
            { parent: animGroup, embed: 0.03 * S }
        );
    }

    // 11. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], {
        accepts: ['character_driver', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0, L.rotorY + 0.72 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('port_a', animGroup, [L.shaftW * 0.46 + 0.34 * S, portY, portZ], [0, Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });
    addSocket('port_b', animGroup, [-(L.shaftW * 0.46 + 0.34 * S), portY, portZ], [0, -Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });
    addSocket(
        'vfx_exhaust',
        animGroup,
        L.hasAuxSilosAndStack ? [L.stackX, stackTopY + 0.04 * S, L.stackZ] : [0, L.rotorY + 0.36 * S, 0],
        [0, 0, 0],
        { accepts: ['vfx_thruster', 'vfx_status'] }
    );

    addAutoCollider(plinth, { name: 'col_refinery_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([coreShaft, catwalkDeck], { name: 'col_refinery_core', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([upperDrum, shroudRing], { name: 'col_refinery_upper', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}