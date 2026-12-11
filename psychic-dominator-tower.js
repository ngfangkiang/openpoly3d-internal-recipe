// Asset: psychic_dominator_tower | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Fortified RTS psychic superweapon spire with counter-rotating gyro rings & pulsing psi-core.
// Rig: rotary_mechanism (ring_outer_pivot, ring_inner_pivot, rotor_pivot, float_pivot -> core_pivot).

export const meta = {
    id: 'psychic_dominator_tower',
    name: 'Psychic Dominator Tower',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rts_superweapon', 'rotary_emitter', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['rts', 'superweapon', 'tower', 'psychic', 'scifi', 'defense', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_violet', options: ['imperial_violet', 'obsidian_crimson', 'cyber_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        ringCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasRelayPylons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Psi Dominator',
            values: { colorway: 'imperial_violet', accentColor: '', towerHeight: 1.0, ringCount: 2, hasRelayPylons: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Psi Beacon',
            values: { colorway: 'cyber_teal', accentColor: '', towerHeight: 0.85, ringCount: 1, hasRelayPylons: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Overlord Superweapon',
            values: { colorway: 'obsidian_crimson', accentColor: '', towerHeight: 1.2, ringCount: 3, hasRelayPylons: true, nightMode: false, scale: 1.12 }
        },
        night_or_state: {
            label: 'Night Psi Surge',
            values: { colorway: 'imperial_violet', accentColor: '#FF3B6B', towerHeight: 1.05, ringCount: 2, hasRelayPylons: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tri-Ring Citadel Spire',
            values: { colorway: 'obsidian_crimson', accentColor: '#00E5FF', towerHeight: 1.1, ringCount: 3, hasRelayPylons: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['psi_corps_command_bunker', 'psychic_beacon_relay', 'kinetic_prism_defense_tower', 'armored_harvester_tank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeTaperedTube, makeStrutBetween, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_violet', 'obsidian_crimson', 'cyber_teal'], 'imperial_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 0.85, 1.2, 1.0);
    const ringCount = clampInt(options.ringCount, 1, 3, 2);
    const hasRelayPylons = options.hasRelayPylons !== undefined ? Boolean(options.hasRelayPylons) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, ringCount, hasRelayPylons, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        imperial_violet: { armor: '#4B3D6B', concrete: '#6A707C', darkMetal: '#2E333E', brass: '#D4A24C', glow: '#FF3B6B', glass: '#C79BFF' },
        obsidian_crimson: { armor: '#383B44', concrete: '#5A5E68', darkMetal: '#22252C', brass: '#C88D42', glow: '#FF453A', glass: '#FF9EAA' },
        cyber_teal: { armor: '#2E5563', concrete: '#67747C', darkMetal: '#26323A', brass: '#B8C4D0', glow: '#00E5FF', glass: '#8FD3F4' }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        towerHeight,
        ringCount,
        hasRelayPylons,
        rPlinth: 3.15 * S,
        plinthH: 0.42 * S,
        plinthStepH: 0.24 * S,
        bunkerW: 3.30 * S,
        bunkerH: 1.75 * S,
        bunkerD: 3.30 * S,
        rSpireBot: 1.18 * S,
        rSpireTop: 0.68 * S,
        spireH: 3.25 * S * towerHeight,
        rCore: 0.64 * S,
        rDome: 0.98 * S,
        rOuterRing: 1.82 * S,
        rInnerRing: 1.38 * S,
        rCrownRing: 1.06 * S,
        rPylon: 0.34 * S,
        pylonH: 1.55 * S
    });

    const matArmor = makeMat('mat_psi_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.08,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matConcrete = makeMat('mat_psi_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02
    });
    const matDarkMetal = makeMat('mat_psi_dark_metal', 'secondary_trim', {
        color: pal.darkMetal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_psi_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_psi_dome_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false
    });
    const matGlow = makeMat('mat_psi_energy_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 1.2, pulseAmpRange: [0.8, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_psi_armor) matByName.mat_psi_armor.color.set(p.armor);
        if (matByName.mat_psi_concrete) matByName.mat_psi_concrete.color.set(p.concrete);
        if (matByName.mat_psi_dark_metal) matByName.mat_psi_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_psi_brass) matByName.mat_psi_brass.color.set(p.brass);
        if (matByName.mat_psi_dome_glass) matByName.mat_psi_dome_glass.color.set(p.glass);
        if (matByName.mat_psi_energy_core) {
            matByName.mat_psi_energy_core.color.set(g);
            setDayEmissive(matByName.mat_psi_energy_core, g, 0.45);
            setNightEmissive(matByName.mat_psi_energy_core, g, 1.75);
        }
    });

    // --- 1. Stepped Octagonal Citadel Plinth (Zero Coplanar Z-Fighting) ---
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.72],
        [L.rPlinth - 0.14 * S, L.plinthH], [0, L.plinthH]
    ], 8));
    plinthGeo.rotateY(Math.PI / 8);
    const plinthBase = markNamedPart(makeMesh('psi_plinth_base', plinthGeo, matConcrete));
    animGroup.add(plinthBase);
    plinthGeo.dispose();

    const stepY = L.plinthH - 0.02 * S;
    const stepGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth * 0.82, 0], [L.rPlinth * 0.82, L.plinthStepH * 0.78],
        [L.rPlinth * 0.78, L.plinthStepH], [0, L.plinthStepH]
    ], 8));
    stepGeo.rotateY(Math.PI / 8);
    const plinthStep = markNamedPart(makeMesh('psi_plinth_step', stepGeo, matDarkMetal));
    plinthStep.position.set(0, stepY, 0);
    animGroup.add(plinthStep);
    stepGeo.dispose();

    // --- 2. Fortified Tapered Bunker Core & 4 Heavy Buttresses ---
    const bunkerBaseY = stepY + L.plinthStepH - 0.03 * S;
    const bunkerCore = markNamedPart(makeMesh(
        'psi_bunker_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW, L.bunkerH, L.bunkerD, 0.14 * S, 2, 2.45, 0.90)),
        matArmor
    ));
    bunkerCore.position.set(0, bunkerBaseY + L.bunkerH * 0.5, 0);
    animGroup.add(bunkerCore);

    const bunkerDeckY = bunkerBaseY + L.bunkerH;
    const bunkerCap = markNamedPart(makeMesh(
        'psi_bunker_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW * 0.94, 0.22 * S, L.bunkerD * 0.94, 0.08 * S, 2, 2.4)),
        matDarkMetal
    ));
    bunkerCap.position.set(0, bunkerDeckY + 0.06 * S, 0);
    animGroup.add(bunkerCap);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, L.bunkerH * 0.96, 0.92 * S, 0.08 * S, 2, 2.4, 0.68));
    const buttressFootGeo = makeRoundedBox(0.72 * S, 0.26 * S, 1.04 * S, 0.05 * S, 1, 2.5);
    for (let bi = 0; bi < 4; bi++) {
        const ang = (bi * Math.PI * 0.5) + Math.PI * 0.25;
        const bx = Math.sin(ang) * (L.bunkerW * 0.50);
        const bz = Math.cos(ang) * (L.bunkerD * 0.50);
        const but = makeMesh(`psi_buttress_${bi + 1}`, buttressGeo, matDarkMetal);
        but.position.set(bx, bunkerBaseY + L.bunkerH * 0.44, bz);
        but.rotation.y = ang;
        const foot = makeMesh(`psi_buttress_foot_${bi + 1}`, buttressFootGeo, matConcrete);
        foot.position.set(Math.sin(ang) * (L.bunkerW * 0.53), bunkerBaseY + 0.10 * S, Math.cos(ang) * (L.bunkerD * 0.53));
        foot.rotation.y = ang;
        animGroup.add(but, foot);
    }
    buttressGeo.dispose();
    buttressFootGeo.dispose();

    // --- 3. Front Recessed Armored Blast Hatch (+Z) + 512px Psi Emblem Decal ---
    const hatchH = 1.26 * S;
    const hatchD = 0.36 * S;
    const hatchMesh = markNamedPart(makeMesh(
        'psi_front_blast_hatch',
        makeRecessedPanel(1.38 * S, hatchH, hatchD, 0.16 * S, 0.22 * S, 0.03 * S),
        matDarkMetal
    ));
    hatchMesh.position.set(0, bunkerBaseY + hatchH * 0.5 + 0.04 * S, L.bunkerD * 0.5 + 0.08 * S);
    animGroup.add(hatchMesh);

    const hatchLintel = makeMesh('psi_hatch_lintel', makeRoundedBox(1.56 * S, 0.20 * S, 0.46 * S, 0.04 * S, 2, 2.4), matBrass);
    hatchLintel.position.set(0, bunkerBaseY + hatchH + 0.12 * S, L.bunkerD * 0.5 + 0.08 * S);
    animGroup.add(hatchLintel);

    const hatchBeacon = makeMesh('psi_hatch_beacon', makeRoundedBox(0.64 * S, 0.10 * S, 0.10 * S, 0.02 * S, 1, 2.5), matGlow, false);
    hatchBeacon.position.set(0, bunkerBaseY + hatchH + 0.12 * S, L.bunkerD * 0.5 + 0.30 * S);
    animGroup.add(hatchBeacon);

    const psiEmblemMat = makeCanvasDecal('mat_psi_emblem_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: '#1E222B', primaryColor: pal.brass, accentColor: glowHex });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 22;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.40, w * 0.23, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI-DOMINATOR', w * 0.5, h * 0.94, w * 0.84);
    }, {
        width: 512, height: 512, roughness: 0.32, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('psi_front_emblem', hatchMesh, psiEmblemMat, [0.96 * S, 0.88 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.22 * S, surfaceOffset: 0.012 * S, parent: animGroup
    });

    // --- 4. Back (-Z) Armored Cooling Bank & Side Conduit Ports (4-View Detail) ---
    const rearCooling = markNamedPart(makeMesh(
        'psi_rear_cooling_bay',
        makeRecessedPanel(1.64 * S, 1.16 * S, 0.32 * S, 0.16 * S, 0.18 * S, 0.03 * S, { face: '-z' }),
        matDarkMetal
    ));
    rearCooling.position.set(0, bunkerBaseY + 0.78 * S, -(L.bunkerD * 0.5 + 0.06 * S));
    animGroup.add(rearCooling);

    const louverGeo = makeRoundedBox(1.24 * S, 0.10 * S, 0.14 * S, 0.02 * S, 1, 2.5);
    for (let li = 0; li < 4; li++) {
        const lv = makeMesh(`psi_rear_louver_${li + 1}`, louverGeo, matBrass);
        lv.position.set(0, bunkerBaseY + 0.46 * S + li * 0.22 * S, -(L.bunkerD * 0.5 + 0.14 * S));
        lv.rotation.x = 0.26;
        animGroup.add(lv);
    }
    louverGeo.dispose();

    const portGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.34 * S, 0.18 * S], [0.26 * S, 0.26 * S], [0.26 * S, 0.38 * S], [0, 0.38 * S]
    ], 12));
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const port = makeMesh(`psi_side_port_${tag}`, portGeo, matBrass);
        port.position.set(sgn * (L.bunkerW * 0.48), bunkerBaseY + 0.68 * S, 0);
        port.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(port);
    }
    portGeo.dispose();

    // --- 5. Hero Asymmetry: Low-Profile Telemetry Dish & Side Capacitor Cabinet (Clear of Sweep) ---
    const asymBox = markNamedPart(makeMesh(
        'psi_aux_capacitor_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.92 * S, 0.68 * S, 0.06 * S, 2, 2.4)),
        matDarkMetal
    ));
    asymBox.position.set(-L.bunkerW * 0.5 - 0.34 * S, bunkerBaseY + 0.46 * S, 0.62 * S);
    animGroup.add(asymBox);

    const asymGauge = makeMesh('psi_aux_gauge_glow', makeRoundedBox(0.28 * S, 0.18 * S, 0.08 * S, 0.02 * S, 1, 2.5), matGlow, false);
    asymGauge.position.set(-L.bunkerW * 0.5 - 0.34 * S, bunkerBaseY + 0.64 * S, 0.96 * S);
    animGroup.add(asymGauge);

    const dishMast = makeMesh('psi_telemetry_mast', makeRoundedBox(0.14 * S, 0.88 * S, 0.14 * S, 0.02 * S, 1, 2.5), matBrass);
    dishMast.position.set(-L.bunkerW * 0.5 - 0.34 * S, bunkerBaseY + 1.32 * S, 0.62 * S);
    animGroup.add(dishMast);

    const dishGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0.02 * S], [0.38 * S, 0.12 * S], [0.42 * S, 0.18 * S],
        [0.36 * S, 0.18 * S], [0.12 * S, 0.08 * S], [0, 0.06 * S]
    ], 14);
    const dishMesh = markNamedPart(makeMesh('psi_telemetry_dish', dishGeo, matArmor));
    dishMesh.position.set(-L.bunkerW * 0.5 - 0.34 * S, bunkerBaseY + 1.76 * S, 0.62 * S);
    dishMesh.rotation.set(0.68, -0.45, 0.18);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const conduitPts = [
        [L.bunkerW * 0.46, bunkerBaseY + 0.68 * S, -0.42 * S],
        [L.bunkerW * 0.62, bunkerBaseY + 1.05 * S, -0.42 * S],
        [L.bunkerW * 0.52, bunkerDeckY + 0.36 * S, -0.34 * S],
        [L.rSpireBot * 0.86, bunkerDeckY + 0.62 * S, -0.24 * S]
    ];
    const sideConduit = makeMesh('psi_aux_power_conduit', makeTaperedTube(conduitPts, [0.12 * S, 0.11 * S, 0.10 * S, 0.11 * S], 16, 10), matBrass);
    animGroup.add(sideConduit);

    // --- 6. Central Tapered Armored Spire, Helical Power Ribbon & 4 Containment Claws ---
    const spireBaseY = bunkerDeckY + 0.10 * S;
    const spireTopY = spireBaseY + L.spireH;
    const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rSpireBot * 1.12, 0],
        [L.rSpireBot * 1.06, 0.24 * S],
        [L.rSpireBot, 0.38 * S],
        [L.rSpireBot * 0.86, L.spireH * 0.36],
        [L.rSpireTop * 1.12, L.spireH * 0.72],
        [L.rSpireTop, L.spireH * 0.90],
        [L.rSpireTop * 1.24, L.spireH * 0.95],
        [L.rSpireTop * 1.18, L.spireH],
        [0, L.spireH]
    ], 12));
    const spireShaft = markNamedPart(makeMesh('psi_central_spire', spireGeo, matArmor));
    spireShaft.position.set(0, spireBaseY, 0);
    animGroup.add(spireShaft);
    spireGeo.dispose();

    const evalSpireRadius = (y, t) => L.rSpireBot * (1 - t) + L.rSpireTop * t + 0.04 * S;
    const helixGeo = wrapRibbonOnSurface(evalSpireRadius, spireBaseY + 0.42 * S, spireTopY - 0.38 * S, {
        turns: 1.75, samples: 30, thickness: 0.09 * S, width: 0.22 * S, embed: 0.02 * S, profile: 'strap'
    });
    const helixRibbon = markNamedPart(makeMesh('psi_spire_helical_conduit', helixGeo, matBrass));
    animGroup.add(helixRibbon);
    helixGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [1.0, 0], [1.05, 0.10 * S], [1.0, 0.22 * S], [0, 0.22 * S]
    ], 12);
    for (let ci = 0; ci < 3; ci++) {
        const t = 0.22 + ci * 0.28;
        const rCol = evalSpireRadius(spireBaseY + L.spireH * t, t) + 0.08 * S;
        const col = makeMesh(`psi_spire_collar_${ci + 1}`, collarGeo, matDarkMetal);
        col.scale.set(rCol, 1, rCol);
        col.position.set(0, spireBaseY + L.spireH * t - 0.11 * S, 0);
        animGroup.add(col);
    }
    collarGeo.dispose();

    const coreY = spireTopY + L.rDome + 0.28 * S;
    const clawTipY = coreY + 0.32 * S;
    for (let ci = 0; ci < 4; ci++) {
        const ang = ci * Math.PI * 0.5;
        const cPts = [
            [Math.sin(ang) * (L.rSpireTop * 0.92), spireTopY - 0.18 * S, Math.cos(ang) * (L.rSpireTop * 0.92)],
            [Math.sin(ang) * (L.rDome + 0.32 * S), spireTopY + 0.36 * S, Math.cos(ang) * (L.rDome + 0.32 * S)],
            [Math.sin(ang) * (L.rDome + 0.22 * S), coreY + 0.02 * S, Math.cos(ang) * (L.rDome + 0.22 * S)],
            [Math.sin(ang) * (L.rDome + 0.02 * S), clawTipY, Math.cos(ang) * (L.rDome + 0.02 * S)]
        ];
        const claw = makeMesh(`psi_containment_claw_${ci + 1}`, makeTaperedTube(cPts, [0.16 * S, 0.14 * S, 0.11 * S, 0.06 * S], 14, 8), matDarkMetal);
        const clawTip = makeMesh(`psi_claw_emitter_${ci + 1}`, new THREE.SphereGeometry(0.09 * S, 8, 6), matGlow, false);
        clawTip.position.set(cPts[3][0], cPts[3][1], cPts[3][2]);
        animGroup.add(claw, clawTip);
    }

    // --- 7. Containment Glass Dome & Articulated Floating Psychic Core (float_pivot -> core_pivot) ---
    const domeBase = makeMesh(
        'psi_dome_seat_ring',
        makeLatheProfile([[0, 0], [L.rDome * 1.04, 0], [L.rDome * 1.04, 0.20 * S], [L.rDome * 0.88, 0.28 * S], [0, 0.28 * S]], 16),
        matBrass
    );
    domeBase.position.set(0, spireTopY - 0.04 * S, 0);
    animGroup.add(domeBase);

    const domeGlass = markNamedPart(makeMesh('psi_containment_dome', new THREE.SphereGeometry(L.rDome, 18, 14), matGlass, false));
    domeGlass.position.set(0, coreY, 0);
    animGroup.add(domeGlass);

    const floatPivot = mountPivotAtLocal('float_pivot', animGroup, [0, coreY, 0], {
        role: 'core_bob', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { bobAmpMeters: 0.06 * S, bobHz: 0.9 }
    });
    const corePivot = mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 20, spinAxis: 'y' }
    });

    const brainCore = markNamedPart(makeMesh(
        'psi_energy_brain_core',
        makeSmoothBlob(L.rCore, { wSeg: 14, hSeg: 12, amp: 0.14, freq: 3.4, scaleX: 1.06, scaleY: 0.94, scaleZ: 1.12, seed: 17 }),
        matGlow, false
    ));
    brainCore.userData.allowFloat = true;
    const coreBand = makeMesh('psi_core_equator_band', new THREE.TorusGeometry(L.rCore * 1.06, 0.055 * S, 8, 20), matBrass);
    coreBand.rotation.x = Math.PI * 0.5;
    coreBand.userData.allowFloat = true;
    corePivot.add(brainCore, coreBand);

    // --- 8. Counter-Rotating Psychic Emitter Rings (ring_outer_pivot, ring_inner_pivot, rotor_pivot) ---
    const ringOuterPivot = mountPivotAtLocal('ring_outer_pivot', animGroup, [0, coreY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y' }
    });
    const outerRingOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_offset', { rot: [0.16, 0, -0.10] });
    const outerRingMesh = markNamedPart(makeMesh('psi_outer_gyro_ring', new THREE.TorusGeometry(L.rOuterRing, 0.11 * S, 10, 28), matDarkMetal));
    outerRingMesh.rotation.x = Math.PI * 0.5;
    outerRingMesh.userData.allowFloat = true;
    const outerGlowStrip = makeMesh('psi_outer_ring_glow', new THREE.TorusGeometry(L.rOuterRing - 0.10 * S, 0.036 * S, 8, 28), matGlow, false);
    outerGlowStrip.rotation.x = Math.PI * 0.5;
    outerGlowStrip.userData.allowFloat = true;
    outerRingOffset.add(outerRingMesh, outerGlowStrip);

    const nodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, 0.36 * S, 0.04 * S, 1, 2.4));
    for (let ni = 0; ni < 4; ni++) {
        const ang = ni * Math.PI * 0.5;
        const nMesh = makeMesh(`psi_outer_node_${ni + 1}`, nodeGeo, matBrass);
        nMesh.position.set(Math.sin(ang) * L.rOuterRing, 0, Math.cos(ang) * L.rOuterRing);
        nMesh.rotation.y = ang;
        nMesh.userData.allowFloat = true;
        outerRingOffset.add(nMesh);
    }
    nodeGeo.dispose();

    if (L.ringCount >= 2) {
        const ringInnerPivot = mountPivotAtLocal('ring_inner_pivot', animGroup, [0, coreY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -28, spinAxis: 'y' }
        });
        const innerRingOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', { rot: [-0.42, 0, 0.28] });
        const innerRingMesh = markNamedPart(makeMesh('psi_inner_gyro_ring', new THREE.TorusGeometry(L.rInnerRing, 0.08 * S, 10, 24), matBrass));
        innerRingMesh.rotation.x = Math.PI * 0.5;
        innerRingMesh.userData.allowFloat = true;
        innerRingOffset.add(innerRingMesh);

        const finGeo = makeRoundedBox(0.10 * S, 0.30 * S, 0.22 * S, 0.02 * S, 1, 2.5);
        for (let fi = 0; fi < 4; fi++) {
            const ang = fi * Math.PI * 0.5 + Math.PI * 0.25;
            const fin = makeMesh(`psi_inner_fin_${fi + 1}`, finGeo, matArmor);
            fin.position.set(Math.sin(ang) * L.rInnerRing, 0, Math.cos(ang) * L.rInnerRing);
            fin.rotation.y = ang;
            fin.userData.allowFloat = true;
            innerRingOffset.add(fin);
        }
        finGeo.dispose();
    }

    const crownY = coreY + L.rDome + 0.44 * S;
    const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [0, crownY, 0], {
        role: 'crown_rotor', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y' }
    });
    const crownHub = markNamedPart(makeMesh(
        'psi_crown_rotor_hub',
        makeLatheProfile([[0, 0], [0.28 * S, 0], [0.22 * S, 0.36 * S], [0.06 * S, 0.92 * S], [0, 0.96 * S]], 10),
        matBrass
    ));
    crownHub.userData.allowFloat = true;
    const crownOrb = makeMesh('psi_crown_apex_orb', new THREE.SphereGeometry(0.16 * S, 10, 8), matGlow, false);
    crownOrb.position.set(0, 1.02 * S, 0);
    crownOrb.userData.allowFloat = true;
    rotorPivot.add(crownHub, crownOrb);

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.52 * S, 0.38 * S, 0.03 * S, 1, 2.4, 0.62));
    for (let bi = 0; bi < 3; bi++) {
        const ang = (bi * Math.PI * 2) / 3;
        const blade = makeMesh(`psi_crown_vane_${bi + 1}`, bladeGeo, matArmor);
        blade.position.set(Math.sin(ang) * 0.48 * S, 0.22 * S, Math.cos(ang) * 0.48 * S);
        blade.rotation.y = ang;
        blade.userData.allowFloat = true;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    if (L.ringCount >= 3) {
        const crownRing = markNamedPart(makeMesh('psi_crown_halo_ring', new THREE.TorusGeometry(L.rCrownRing, 0.065 * S, 8, 24), matDarkMetal));
        crownRing.rotation.x = Math.PI * 0.5;
        crownRing.position.set(0, 0.14 * S, 0);
        crownRing.userData.allowFloat = true;
        const crownGlow = makeMesh('psi_crown_halo_glow', new THREE.TorusGeometry(L.rCrownRing - 0.06 * S, 0.025 * S, 6, 24), matGlow, false);
        crownGlow.rotation.x = Math.PI * 0.5;
        crownGlow.position.set(0, 0.14 * S, 0);
        crownGlow.userData.allowFloat = true;
        rotorPivot.add(crownRing, crownGlow);
    }

    // --- 9. Flanking Capacitor Relay Pylons (Structure Knob) ---
    if (L.hasRelayPylons) {
        const pylonGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rPylon, 0], [L.rPylon * 0.90, L.pylonH * 0.25],
            [L.rPylon * 0.68, L.pylonH * 0.78], [L.rPylon * 0.84, L.pylonH * 0.88],
            [L.rPylon * 0.45, L.pylonH], [0, L.pylonH]
        ], 8));
        const coilRingGeo = new THREE.TorusGeometry(L.rPylon * 0.76, 0.045 * S, 6, 14);
        const pylonOrbGeo = new THREE.SphereGeometry(0.16 * S, 10, 8);

        for (const [pi, angDeg] of [[1, 56], [2, 180], [3, -56]]) {
            const ang = (angDeg * Math.PI) / 180;
            const rMount = L.rPlinth * 0.78;
            const px = Math.sin(ang) * rMount;
            const pz = Math.cos(ang) * rMount;
            const pyBase = L.plinthH - 0.03 * S;

            const pylon = markNamedPart(makeMesh(`psi_relay_pylon_${pi}`, pylonGeo, matDarkMetal));
            pylon.position.set(px, pyBase, pz);
            animGroup.add(pylon);

            const coil = makeMesh(`psi_pylon_coil_${pi}`, coilRingGeo, matBrass);
            coil.rotation.x = Math.PI * 0.5;
            coil.position.set(px, pyBase + L.pylonH * 0.68, pz);
            animGroup.add(coil);

            const orb = makeMesh(`psi_pylon_orb_${pi}`, pylonOrbGeo, matGlow, false);
            orb.position.set(px, pyBase + L.pylonH + 0.10 * S, pz);
            animGroup.add(orb);

            makeStrutBetween(
                `psi_pylon_bridge_${pi}`,
                [px * 0.94, pyBase + L.pylonH * 0.42, pz * 0.94],
                [Math.sin(ang) * (L.bunkerW * 0.46), bunkerBaseY + L.bunkerH * 0.52, Math.cos(ang) * (L.bunkerD * 0.46)],
                [0.08 * S, 0.09 * S],
                matBrass,
                { parent: animGroup, embed: 0.04 * S }
            );
        }
        pylonGeo.dispose();
        coilRingGeo.dispose();
        pylonOrbGeo.dispose();
    }

    // --- 10. Sockets & Analytical Colliders ---
    addSocket('front_entry', animGroup, [0, L.plinthH, L.bunkerD * 0.5 + 0.42 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, crownY + 1.24 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('turret_muzzle', corePivot, [0, L.rCore + 0.16 * S, 0], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [L.bunkerW * 0.48 + 0.36 * S, bunkerBaseY + 0.68 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-(L.bunkerW * 0.48 + 0.36 * S), bunkerBaseY + 0.68 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthBase, plinthStep, bunkerCore, bunkerCap], { name: 'col_psi_tower_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([spireShaft, domeGlass], { name: 'col_psi_tower_spire', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}