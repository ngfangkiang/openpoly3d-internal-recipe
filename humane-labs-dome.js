// Asset: humane_labs_dome | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Monumental brutalist bio-research containment dome with recessed airlock, geodesic ribs, cooling stacks, and comms array.
// Rigid static_diorama landmark (24-34m), bottom-only alignment so the central dome stays anchored on X=0, Z=0.

export const meta = {
    id: 'humane_labs_dome',
    name: 'Humane Labs Bio-Research Dome',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 12.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'research_facility'],
    sceneTags: ['landmark', 'dome', 'laboratory', 'research', 'industrial', 'concrete', 'architecture', 'city'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brutalist_bio', options: ['brutalist_bio', 'arctic_containment', 'hazmat_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        domeRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.15, step: 0.05 },
        hasCoolingStacks: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Brutalist Bio-Lab Dome', values: { colorway: 'brutalist_bio', accentColor: '', domeRatio: 1.0, hasCoolingStacks: true, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Containment Core', values: { colorway: 'arctic_containment', accentColor: '', domeRatio: 0.88, hasCoolingStacks: false, hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Grand Research Complex', values: { colorway: 'brutalist_bio', accentColor: '', domeRatio: 1.15, hasCoolingStacks: true, hasFloodlights: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Hazmat Lockdown', values: { colorway: 'hazmat_amber', accentColor: '#FF9E2C', domeRatio: 1.0, hasCoolingStacks: true, hasFloodlights: true, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Arctic Observatory Dome', values: { colorway: 'arctic_containment', accentColor: '#00E5FF', domeRatio: 1.08, hasCoolingStacks: false, hasFloodlights: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['lab_cooling_tower', 'biohazard_containment_tank', 'security_gatehouse_2m', 'research_perimeter_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brutalist_bio', 'arctic_containment', 'hazmat_amber'], 'brutalist_bio');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const domeRatio = clamp(options.domeRatio, 0.88, 1.15, 1.0);
    const hasCoolingStacks = options.hasCoolingStacks !== undefined ? Boolean(options.hasCoolingStacks) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, domeRatio, hasCoolingStacks, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        brutalist_bio: {
            concrete: '#92989E', darkConcrete: '#474E57', domeShell: '#CFD7DF',
            steel: '#7B8794', hazard: '#D49A2A', glass: '#7CC6DF', glow: '#00E5FF', plaqueBg: '#1D232A'
        },
        arctic_containment: {
            concrete: '#D6DDE4', darkConcrete: '#4D5A68', domeShell: '#EDF3F8',
            steel: '#9AA8B8', hazard: '#2F6FD6', glass: '#8FD3F4', glow: '#38F2FF', plaqueBg: '#1C2836'
        },
        hazmat_amber: {
            concrete: '#7A7E82', darkConcrete: '#333840', domeShell: '#B8BDC2',
            steel: '#68707A', hazard: '#D97B1E', glass: '#92C7C7', glow: '#FF9E2C', plaqueBg: '#231F1A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.brutalist_bio;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, domeRatio, hasCoolingStacks, hasFloodlights,
        apronW: 22.8 * S, apronH: 0.48 * S,
        plinthW: 20.6 * S, plinthH: 1.15 * S,
        rBunker: 8.3 * S, bunkerH: 5.7 * S,
        rCollar: 7.7 * S, collarH: 1.85 * S,
        rDome: 7.25 * S, domeH: 9.2 * S * domeRatio,
        cupolaH: 3.1 * S * domeRatio, spireH: 6.7 * S * domeRatio,
        entryW: 6.2 * S, entryH: 4.5 * S, entryD: 3.4 * S,
        entryFrontZ: 10.65 * S,
        rStack: 1.65 * S, stackH: 9.8 * S
    });

    const matConcrete = makeMat('mat_lab_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matDarkConcrete = makeMat('mat_lab_dark_concrete', 'secondary_trim', {
        color: pal.darkConcrete, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matDomeShell = makeMat('mat_lab_dome_shell', 'primary_surface', {
        color: pal.domeShell, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.44, metalness: 0.08,
        microTexture: true, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_lab_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
    });
    const matHazard = makeMat('mat_lab_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.50, metalness: 0.06
    });
    const matGlass = makeMat('mat_lab_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.18, transparent: true, opacity: 0.62, depthWrite: false
    });
    const matGlow = makeMat('mat_lab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brutalist_bio;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lab_concrete) matByName.mat_lab_concrete.color.set(p.concrete);
        if (matByName.mat_lab_dark_concrete) matByName.mat_lab_dark_concrete.color.set(p.darkConcrete);
        if (matByName.mat_lab_dome_shell) matByName.mat_lab_dome_shell.color.set(p.domeShell);
        if (matByName.mat_lab_steel) matByName.mat_lab_steel.color.set(p.steel);
        if (matByName.mat_lab_hazard) matByName.mat_lab_hazard.color.set(p.hazard);
        if (matByName.mat_lab_glass) matByName.mat_lab_glass.color.set(p.glass);
        if (matByName.mat_lab_glow) {
            matByName.mat_lab_glow.color.set(g);
            setDayEmissive(matByName.mat_lab_glow, g, 0.32);
            setNightEmissive(matByName.mat_lab_glow, g, 1.55);
        }
    });

    // 1. Stepped Foundation Plinth
    const apron = makeMesh('lab_plinth_apron', makeRoundedBox(L.apronW, L.apronH, L.apronW, 0.12 * S, 1, 2.4), matDarkConcrete);
    apron.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(apron);

    const plinthBase = markNamedPart(makeMesh('lab_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.16 * S, 2, 2.5), matConcrete));
    plinthBase.position.set(0, L.apronH + L.plinthH * 0.5 - 0.04 * S, 0);
    animGroup.add(plinthBase);
    const deckY = L.apronH + L.plinthH - 0.04 * S;

    // 2. Main Reinforced Concrete Containment Drum (watertight lathe)
    const drumProfile = [
        [0, 0], [L.rBunker + 0.42 * S, 0], [L.rBunker + 0.42 * S, 0.55 * S],
        [L.rBunker + 0.16 * S, 0.95 * S], [L.rBunker, 1.15 * S],
        [L.rBunker * 0.97, L.bunkerH - 0.65 * S], [L.rBunker + 0.28 * S, L.bunkerH - 0.35 * S],
        [L.rBunker + 0.28 * S, L.bunkerH], [0, L.bunkerH]
    ];
    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile(drumProfile, 24, null, 38));
    const bunkerDrum = markNamedPart(makeMesh('lab_bunker_drum', drumGeo, matConcrete));
    bunkerDrum.position.set(0, deckY - 0.06 * S, 0);
    animGroup.add(bunkerDrum);
    drumGeo.dispose();

    const bunkerTopY = deckY + L.bunkerH - 0.06 * S;
    const corniceGeo = makeLatheProfile([
        [0, 0], [L.rBunker + 0.44 * S, 0], [L.rBunker + 0.44 * S, 0.36 * S],
        [L.rCollar + 0.32 * S, 0.52 * S], [0, 0.52 * S]
    ], 24, null, 35);
    const bunkerCornice = markNamedPart(makeMesh('lab_bunker_cornice', corniceGeo, matDarkConcrete));
    bunkerCornice.position.set(0, bunkerTopY - 0.10 * S, 0);
    animGroup.add(bunkerCornice);
    corniceGeo.dispose();

    // 8 Perimeter Radial Concrete Buttresses
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.88 * S, L.bunkerH * 0.88, 1.45 * S, 0.08 * S, 1, 2.4, 0.78));
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4 + Math.PI / 8;
        const bx = Math.sin(ang) * (L.rBunker + 0.22 * S);
        const bz = Math.cos(ang) * (L.rBunker + 0.22 * S);
        const but = makeMesh(`lab_bunker_buttress_${i + 1}`, buttressGeo, matDarkConcrete);
        but.position.set(bx, deckY + L.bunkerH * 0.44 - 0.05 * S, bz);
        but.rotation.y = ang;
        animGroup.add(but);
    }
    buttressGeo.dispose();

    // 3. Front Recessed Blast-Door Airlock Wing (+Z)
    const entryWing = markNamedPart(makeMesh('lab_entry_wing', bakeConvexEdgeHighlight(makeRoundedBox(L.entryW, L.entryH, L.entryD, 0.12 * S, 2, 2.5)), matConcrete));
    entryWing.position.set(0, deckY + L.entryH * 0.5 - 0.06 * S, L.rBunker + L.entryD * 0.34);
    animGroup.add(entryWing);

    const entryFaceZ = entryWing.position.z + L.entryD * 0.5;
    const entryRecess = markNamedPart(makeMesh('lab_entry_recess', makeRecessedPanel(3.4 * S, 3.0 * S, 0.88 * S, 0.36 * S, 0.62 * S, 0.06 * S, { upAxis: '+z' }), matDarkConcrete));
    entryRecess.position.set(0, deckY + 1.50 * S, entryFaceZ - 0.14 * S);
    animGroup.add(entryRecess);

    const blastDoorLeaf = makeMesh('lab_blast_door_panel', makeRoundedBox(2.56 * S, 2.24 * S, 0.22 * S, 0.05 * S, 1, 2.5), matSteel);
    blastDoorLeaf.position.set(0, deckY + 1.46 * S, entryFaceZ - 0.34 * S);
    animGroup.add(blastDoorLeaf);

    const pierGeo = makeRoundedBox(0.76 * S, L.entryH + 0.24 * S, 0.82 * S, 0.07 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const pier = makeMesh(`lab_entry_pier_${sx > 0 ? 'l' : 'r'}`, pierGeo, matDarkConcrete);
        pier.position.set(sx * (L.entryW * 0.44), deckY + (L.entryH + 0.24 * S) * 0.5 - 0.06 * S, entryFaceZ - 0.12 * S);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const entryCanopy = markNamedPart(makeMesh('lab_entry_canopy', makeRoundedBox(L.entryW + 0.55 * S, 0.42 * S, 1.65 * S, 0.06 * S, 1, 2.5), matSteel));
    entryCanopy.position.set(0, deckY + L.entryH - 0.12 * S, entryFaceZ + 0.42 * S);
    animGroup.add(entryCanopy);

    const hazardHeader = makeMesh('lab_entry_hazard_band', makeRoundedBox(L.entryW - 0.30 * S, 0.24 * S, 0.28 * S, 0.04 * S, 1, 2.5), matHazard);
    hazardHeader.position.set(0, deckY + L.entryH - 0.52 * S, entryFaceZ + 0.06 * S);
    animGroup.add(hazardHeader);

    const entryGlowStrip = makeMesh('lab_entry_glow_strip', makeRoundedBox(2.6 * S, 0.16 * S, 0.14 * S, 0.03 * S, 1, 2.5), matGlow, false);
    entryGlowStrip.position.set(0, deckY + 3.12 * S, entryFaceZ + 0.28 * S);
    animGroup.add(entryGlowStrip);

    // 512px Facility Signage Plaque
    const matPlaque = makeCanvasDecal('mat_lab_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.plaqueBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(28, 28, 22, h - 56);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HUMANE LABS', 72, h * 0.38, w - 104);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('BIO-CONTAINMENT DOME // SEC-04', 72, h * 0.72, w - 104);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('lab_entry_plaque', entryCanopy, matPlaque, [3.6 * S, 0.96 * S], {
        face: '+z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.025 * S, parent: animGroup
    });

    // 4. Glazed Observation Gallery Collar
    const collarY = bunkerTopY + 0.36 * S;
    const obsCoreGeo = makeLatheProfile([
        [0, 0], [L.rCollar - 0.38 * S, 0], [L.rCollar - 0.38 * S, L.collarH], [0, L.collarH]
    ], 24, null, 35);
    const obsCore = makeMesh('lab_obs_core', obsCoreGeo, matDarkConcrete);
    obsCore.position.set(0, collarY - 0.04 * S, 0);
    animGroup.add(obsCore);
    obsCoreGeo.dispose();

    const obsGlassGeo = makeLatheProfile([
        [0, 0.14 * S], [L.rCollar, 0.14 * S], [L.rCollar, L.collarH - 0.18 * S], [0, L.collarH - 0.18 * S]
    ], 24, null, 35);
    const obsGlass = markNamedPart(makeMesh('lab_obs_glass', obsGlassGeo, matGlass, false));
    obsGlass.position.set(0, collarY - 0.04 * S, 0);
    animGroup.add(obsGlass);
    obsGlassGeo.dispose();

    const obsCapGeo = makeLatheProfile([
        [0, 0], [L.rCollar + 0.34 * S, 0], [L.rCollar + 0.34 * S, 0.36 * S],
        [L.rDome + 0.24 * S, 0.56 * S], [0, 0.56 * S]
    ], 24, null, 35);
    const obsCap = markNamedPart(makeMesh('lab_obs_cap_ring', obsCapGeo, matSteel));
    obsCap.position.set(0, collarY + L.collarH - 0.20 * S, 0);
    animGroup.add(obsCap);
    obsCapGeo.dispose();

    const mullionGeo = makeRoundedBox(0.24 * S, L.collarH - 0.10 * S, 0.34 * S, 0.04 * S, 1, 2.4);
    for (let mi = 0; mi < 12; mi++) {
        const ang = (mi * Math.PI * 2) / 12;
        const mul = makeMesh(`lab_obs_mullion_${mi + 1}`, mullionGeo, matSteel);
        mul.position.set(Math.sin(ang) * (L.rCollar + 0.06 * S), collarY + L.collarH * 0.48, Math.cos(ang) * (L.rCollar + 0.06 * S));
        mul.rotation.y = ang;
        animGroup.add(mul);
    }
    mullionGeo.dispose();

    // Localized Gallery Accent Light Band (<= 10% emissive budget)
    const obsGlowGeo = makeLatheProfile([
        [0, 0], [L.rCollar - 0.14 * S, 0], [L.rCollar - 0.14 * S, 0.22 * S], [0, 0.22 * S]
    ], 24, null, 35);
    const obsGlowRing = makeMesh('lab_obs_glow_ring', obsGlowGeo, matGlow, false);
    obsGlowRing.position.set(0, collarY + L.collarH * 0.45, 0);
    animGroup.add(obsGlowRing);
    obsGlowGeo.dispose();

    // 5. Geodesic / Ribbed Bio-Containment Dome (watertight lathe + 8 steel meridian ribs + 2 compression rings)
    const domeBaseY = collarY + L.collarH + 0.24 * S;
    const domePts = [[0, 0]];
    const domeSteps = 12;
    for (let i = 0; i <= domeSteps; i++) {
        const t = i / domeSteps;
        const phi = t * (Math.PI * 0.48);
        const rx = Math.max(0.001, Math.cos(phi) * L.rDome);
        const ry = Math.sin(phi) * L.domeH;
        domePts.push([rx, ry]);
    }
    domePts.push([0, L.domeH + 0.04 * S]);
    const mainDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile(domePts, 24, null, 45));
    const mainDome = markNamedPart(makeMesh('lab_main_dome', mainDomeGeo, matDomeShell));
    mainDome.position.set(0, domeBaseY - 0.08 * S, 0);
    animGroup.add(mainDome);
    mainDomeGeo.dispose();

    // 8 Arched Structural Steel Meridian Ribs
    const ribPts = [];
    for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        const phi = t * (Math.PI * 0.46);
        ribPts.push([0, Math.sin(phi) * L.domeH, Math.cos(phi) * (L.rDome + 0.10 * S)]);
    }
    const domeRibGeo = makeTaperedTube(ribPts, [0.22 * S, 0.19 * S, 0.16 * S], 14, 6, { profile: 'rect', aspect: 1.35, capEnds: true });
    for (let i = 0; i < 8; i++) {
        const rib = makeMesh(`lab_dome_rib_${i + 1}`, domeRibGeo, matSteel);
        rib.position.set(0, domeBaseY - 0.08 * S, 0);
        rib.rotation.y = (i * Math.PI) / 4;
        animGroup.add(rib);
    }
    domeRibGeo.dispose();

    // 2 Horizontal Steel Compression Rings
    for (const [idx, frac] of [[1, 0.34], [2, 0.66]]) {
        const phi = frac * Math.PI * 0.48;
        const rRing = Math.cos(phi) * L.rDome + 0.16 * S;
        const ringGeo = makeLatheProfile([
            [0, 0], [rRing, 0], [rRing, 0.28 * S], [0, 0.28 * S]
        ], 24, null, 35);
        const ring = makeMesh(`lab_dome_ring_${idx}`, ringGeo, idx === 1 ? matDarkConcrete : matSteel);
        ring.position.set(0, domeBaseY + Math.sin(phi) * L.domeH - 0.18 * S, 0);
        animGroup.add(ring);
        ringGeo.dispose();
    }

    // 6. Crown Ventilation Cupola, Glazed Oculus & Telemetry Spire
    const cupolaBaseY = domeBaseY + L.domeH - 0.48 * S;
    const oculusFrameGeo = makeLatheProfile([
        [0, 0], [2.45 * S, 0], [2.45 * S, 0.72 * S], [2.05 * S, 1.05 * S], [0, 1.05 * S]
    ], 16, null, 35);
    const oculusFrame = markNamedPart(makeMesh('lab_crown_oculus_frame', oculusFrameGeo, matDarkConcrete));
    oculusFrame.position.set(0, cupolaBaseY, 0);
    animGroup.add(oculusFrame);
    oculusFrameGeo.dispose();

    const oculusGlassGeo = makeLatheProfile([
        [0, 0], [1.92 * S, 0], [1.72 * S, 0.85 * S], [0, 0.85 * S]
    ], 16, null, 35);
    const oculusGlass = makeMesh('lab_crown_oculus_glass', oculusGlassGeo, matGlass, false);
    oculusGlass.position.set(0, cupolaBaseY + 0.88 * S, 0);
    animGroup.add(oculusGlass);
    oculusGlassGeo.dispose();

    const cupolaCapGeo = makeLatheProfile([
        [0, 0], [2.15 * S, 0], [1.65 * S, L.cupolaH * 0.42], [1.10 * S, L.cupolaH * 0.56], [0, L.cupolaH * 0.56]
    ], 16, null, 35);
    const cupolaCap = markNamedPart(makeMesh('lab_crown_cupola', cupolaCapGeo, matSteel));
    cupolaCap.position.set(0, cupolaBaseY + 1.56 * S, 0);
    animGroup.add(cupolaCap);
    cupolaCapGeo.dispose();

    // 4 Radial Crown Exhaust Louver Vents
    const crownVentGeo = makeRoundedBox(0.55 * S, 0.75 * S, 0.72 * S, 0.06 * S, 1, 2.4);
    for (let vi = 0; vi < 4; vi++) {
        const ang = (vi * Math.PI) * 0.5;
        const vent = makeMesh(`lab_crown_vent_${vi + 1}`, crownVentGeo, matHazard);
        vent.position.set(Math.sin(ang) * 1.98 * S, cupolaBaseY + 1.15 * S, Math.cos(ang) * 1.98 * S);
        vent.rotation.y = ang;
        animGroup.add(vent);
    }
    crownVentGeo.dispose();

    const spireBaseY = cupolaBaseY + 1.56 * S + L.cupolaH * 0.52;
    const mastGeo = makeLatheProfile([
        [0, 0], [0.52 * S, 0], [0.34 * S, L.spireH * 0.45],
        [0.18 * S, L.spireH * 0.85], [0.10 * S, L.spireH], [0, L.spireH]
    ], 12, null, 35);
    const spireMast = markNamedPart(makeMesh('lab_spire_mast', mastGeo, matSteel));
    spireMast.position.set(0, spireBaseY - 0.12 * S, 0);
    animGroup.add(spireMast);
    mastGeo.dispose();

    // Helical Cable/Antenna Ribbon Wrapping the Telemetry Spire
    const helixGeo = wrapRibbonOnSurface((y, t) => (0.50 - 0.34 * t) * S + 0.06 * S, spireBaseY + 0.45 * S, spireBaseY + L.spireH * 0.78, {
        turns: 2.0, samples: 24, thickness: 0.06 * S, width: 0.14 * S, embed: 0.02 * S
    });
    animGroup.add(markNamedPart(makeMesh('lab_spire_helix', helixGeo, matHazard)));
    helixGeo.dispose();

    const spireTopY = spireBaseY + L.spireH - 0.12 * S;
    const beacon = markNamedPart(makeMesh('lab_aviation_beacon', new THREE.SphereGeometry(0.34 * S, 10, 8), matGlow, false));
    beacon.position.set(0, spireTopY + 0.22 * S, 0);
    animGroup.add(beacon);

    // 7. Asymmetric Right (-X) HVAC Intake Bay & Parabolic Comms Dish
    const hvacBay = markNamedPart(makeMesh('lab_hvac_bay_r', bakeConvexEdgeHighlight(makeRoundedBox(3.2 * S, 3.8 * S, 5.2 * S, 0.12 * S, 2, 2.5)), matConcrete));
    hvacBay.position.set(-(L.rBunker + 0.95 * S), deckY + 1.9 * S - 0.06 * S, -0.4 * S);
    animGroup.add(hvacBay);

    const hvacLouver = makeMesh('lab_hvac_louver_r', makeRecessedPanel(0.72 * S, 2.2 * S, 3.4 * S, 0.28 * S, 0.44 * S, 0.05 * S, { upAxis: '-x' }), matDarkConcrete);
    hvacLouver.position.set(hvacBay.position.x - 1.48 * S, deckY + 2.05 * S, hvacBay.position.z);
    animGroup.add(hvacLouver);

    const commsPed = makeMesh('lab_comms_pedestal', makeRoundedBox(1.1 * S, 1.8 * S, 1.1 * S, 0.08 * S, 1, 2.5), matDarkConcrete);
    commsPed.position.set(hvacBay.position.x - 0.15 * S, deckY + 3.8 * S + 0.82 * S, hvacBay.position.z + 0.85 * S);
    animGroup.add(commsPed);

    const dishGeo = makeLatheProfile([
        [0, 0], [0.42 * S, 0], [1.45 * S, 0.55 * S], [1.52 * S, 0.68 * S],
        [1.36 * S, 0.68 * S], [0.35 * S, 0.18 * S], [0, 0.16 * S]
    ], 16, null, 35);
    const commsDish = markNamedPart(makeMesh('lab_comms_dish', dishGeo, matDomeShell));
    commsDish.position.set(commsPed.position.x, commsPed.position.y + 1.05 * S, commsPed.position.z);
    commsDish.rotation.set(0.42, -0.35, 0.35);
    animGroup.add(commsDish);
    dishGeo.dispose();

    const feedHorn = makeMesh('lab_comms_feedhorn', makeRoundedBox(0.24 * S, 0.95 * S, 0.24 * S, 0.05 * S, 1, 2.4), matSteel);
    feedHorn.position.set(commsDish.position.x - 0.22 * S, commsDish.position.y + 0.56 * S, commsDish.position.z + 0.28 * S);
    feedHorn.rotation.copy(commsDish.rotation);
    animGroup.add(feedHorn);

    // 8. Rear (-Z) Service Dock & Pressurized Bio-Containment Tanks (Back-3/4 Polish)
    const rearDock = markNamedPart(makeMesh('lab_rear_dock', makeRecessedPanel(4.6 * S, 3.2 * S, 1.25 * S, 0.38 * S, 0.68 * S, 0.06 * S, { upAxis: '-z' }), matDarkConcrete));
    rearDock.position.set(0, deckY + 1.60 * S, -(L.rBunker + 0.18 * S));
    animGroup.add(rearDock);

    const tankGeo = makeLatheProfile([
        [0, 0], [0.95 * S, 0], [0.95 * S, 3.8 * S], [0.76 * S, 4.35 * S], [0.32 * S, 4.55 * S], [0, 4.55 * S]
    ], 14, null, 35);
    for (const sx of [-1, 1]) {
        const tx = sx * 3.65 * S;
        const tz = -(L.rBunker + 0.85 * S);
        const tank = makeMesh(`lab_rear_tank_${sx > 0 ? 'l' : 'r'}`, tankGeo, matDomeShell);
        tank.position.set(tx, deckY - 0.06 * S, tz);
        animGroup.add(tank);

        const pipe = makeStrutBetween(
            `lab_rear_pipe_${sx > 0 ? 'l' : 'r'}`,
            [tx, deckY + 3.4 * S, tz],
            [sx * 3.1 * S, deckY + 3.4 * S, -(L.rBunker - 0.35 * S)],
            0.22 * S, matSteel, { embed: 0.18 * S, radialSeg: 8 }
        );
        animGroup.add(pipe);
    }
    tankGeo.dispose();

    // 9. Front Approach Security Bollards
    const bollardGeo = makeRoundedBox(0.46 * S, 1.05 * S, 0.46 * S, 0.07 * S, 1, 2.5);
    for (const [bi, bx] of [[-2.6, -2.6], [-1.5, -1.5], [1.5, 1.5], [2.6, 2.6]].entries()) {
        const bol = makeMesh(`lab_entry_bollard_${bi + 1}`, bollardGeo, matHazard);
        bol.position.set(bx[0] * S, deckY + 0.48 * S, L.entryFrontZ - 0.35 * S);
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    // 10. Optional Asymmetric Left (+X) Cooling Towers & Overhead Coolant Bridge
    const coolingNodes = [];
    if (hasCoolingStacks) {
        const sidePadL = markNamedPart(makeMesh('lab_cooling_pad_l', makeRoundedBox(4.8 * S, L.plinthH * 0.92, 9.6 * S, 0.14 * S, 1, 2.5), matDarkConcrete));
        sidePadL.position.set(L.plinthW * 0.5 + 1.8 * S, L.apronH + L.plinthH * 0.42 - 0.04 * S, -0.6 * S);
        animGroup.add(sidePadL);
        coolingNodes.push(sidePadL);

        const stackGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rStack * 1.15, 0], [L.rStack * 1.12, 0.9 * S],
            [L.rStack * 0.82, L.stackH * 0.58], [L.rStack * 0.92, L.stackH * 0.92],
            [L.rStack * 1.02, L.stackH], [0, L.stackH]
        ], 18, null, 38));
        const stackRimGeo = makeLatheProfile([
            [0, 0], [L.rStack * 1.06, 0], [L.rStack * 1.06, 0.34 * S], [0, 0.34 * S]
        ], 18, null, 35);

        for (const [si, szOff] of [[1, 1.95 * S], [2, -2.55 * S]]) {
            const sxPos = L.plinthW * 0.5 + 1.85 * S;
            const szPos = -0.6 * S + szOff;
            const stack = markNamedPart(makeMesh(`lab_cooling_stack_${si}`, stackGeo, matConcrete));
            stack.position.set(sxPos, deckY - 0.10 * S, szPos);
            animGroup.add(stack);
            coolingNodes.push(stack);

            const rim = makeMesh(`lab_cooling_rim_${si}`, stackRimGeo, matHazard);
            rim.position.set(sxPos, deckY + L.stackH - 0.28 * S, szPos);
            animGroup.add(rim);

            const duct = makeStrutBetween(
                `lab_coolant_duct_${si}`,
                [sxPos - L.rStack * 0.65, deckY + 4.4 * S, szPos],
                [L.rBunker - 0.45 * S, deckY + 4.4 * S, szPos * 0.65],
                0.44 * S, matSteel, { embed: 0.24 * S, radialSeg: 10 }
            );
            animGroup.add(duct);
        }
        stackGeo.dispose();
        stackRimGeo.dispose();
    }

    // 11. Optional Perimeter Security Floodlights
    if (hasFloodlights) {
        const postGeo = makeRoundedBox(0.42 * S, 2.2 * S, 0.42 * S, 0.06 * S, 1, 2.5);
        const headGeo = makeRoundedBox(0.76 * S, 0.36 * S, 0.52 * S, 0.05 * S, 1, 2.5);
        const lensGeo = new THREE.SphereGeometry(0.20 * S, 8, 6);
        const corners = [[-0.86, 0.86], [0.86, 0.86], [-0.86, -0.86], [0.86, -0.86]];
        for (const [ci, [fx, fz]] of corners.entries()) {
            const post = makeMesh(`lab_flood_post_${ci + 1}`, postGeo, matDarkConcrete);
            placeOnPlinth(post, plinthBase, { xRatio: fx, zRatio: fz, margin: 0.35 * S, embed: 0.06 * S });
            animGroup.add(post);

            const head = makeMesh(`lab_flood_head_${ci + 1}`, headGeo, matSteel);
            head.position.set(post.position.x, post.position.y + 1.16 * S, post.position.z);
            head.rotation.y = Math.atan2(-fx, -fz);
            animGroup.add(head);

            const lens = makeMesh(`lab_flood_lens_${ci + 1}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 1.08 * S, post.position.z);
            animGroup.add(lens);
        }
        postGeo.dispose();
        headGeo.dispose();
        lensGeo.dispose();
    }

    // 12. Standard Landmark Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, deckY, L.entryFrontZ + 0.55 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, spireTopY + 0.65 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('rear_pipe_port', animGroup, [0, deckY + 1.6 * S, -(L.rBunker + 0.95 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthBase, bunkerDrum, mainDome, cupolaCap], { name: 'col_lab_dome_core', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([entryWing, entryCanopy], { name: 'col_lab_entry_wing', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (coolingNodes.length > 0) {
        addAutoCollider(coolingNodes, { name: 'col_lab_cooling_stacks', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}