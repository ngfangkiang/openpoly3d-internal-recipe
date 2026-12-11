// Asset: airport_helipad | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Elevated aviation helipad tower with cantilevered octagonal TLOF deck, 512px H-marking, ATC kiosk, windsock, and beacon mast.

export const meta = {
    id: 'airport_helipad',
    name: 'Elevated Aviation Helipad',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 8.4, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'landing_pad'],
    sceneTags: ['helipad', 'heliport', 'aviation', 'airport', 'landing_pad', 'tower', 'landmark'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civil_aviation', options: ['civil_aviation', 'coast_guard', 'corporate_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasControlKiosk: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Civil Aviation Heliport', values: { colorway: 'civil_aviation', accentColor: '', spireRatio: 1.0, hasControlKiosk: true, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Slate Pad', values: { colorway: 'corporate_slate', accentColor: '', spireRatio: 0.88, hasControlKiosk: false, hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Coast Guard Skyport', values: { colorway: 'coast_guard', accentColor: '', spireRatio: 1.15, hasControlKiosk: true, hasFloodlights: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Approach Heliport', values: { colorway: 'civil_aviation', accentColor: '#00E5FF', spireRatio: 1.02, hasControlKiosk: true, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rescue Deck Minimal', values: { colorway: 'coast_guard', accentColor: '#FF9E2C', spireRatio: 1.06, hasControlKiosk: true, hasFloodlights: false, nightMode: false, scale: 0.98 } }
    },
    relatedAssets: ['airport_control_tower', 'airport_rescue_helicopter', 'airport_fuel_tanker_truck', 'airport_radar_dome'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civil_aviation', 'coast_guard', 'corporate_slate'], 'civil_aviation');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.85, 1.18, 1.0);
    const hasControlKiosk = options.hasControlKiosk !== undefined ? Boolean(options.hasControlKiosk) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasControlKiosk, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        civil_aviation: {
            concrete: '#C8CED6', asphalt: '#303640', steel: '#B4C0CC', dark: '#3E4652',
            safety: '#F0B429', rescue: '#D13B3B', glass: '#8FD3F4', glow: '#38E878', beacon: '#FF4B3E'
        },
        coast_guard: {
            concrete: '#D6DCE3', asphalt: '#2B333E', steel: '#C2CCD6', dark: '#35404E',
            safety: '#F46B2A', rescue: '#E23D28', glass: '#95DCF8', glow: '#00E5FF', beacon: '#FF9E2C'
        },
        corporate_slate: {
            concrete: '#8F97A3', asphalt: '#262B33', steel: '#A8B4C2', dark: '#2E343E',
            safety: '#E5A93B', rescue: '#C94242', glass: '#7CC6EB', glow: '#00E5FF', beacon: '#FF5252'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.civil_aviation;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deckBotYVal = 12.2 * S * spireRatio;
    const deckHVal = 1.38 * S;
    const deckTopYVal = deckBotYVal + deckHVal;
    const mastHVal = 11.6 * S * spireRatio;

    const L = strictLayout({
        S,
        apronW: 11.4 * S,
        apronH: 0.48 * S,
        plinthW: 9.8 * S,
        plinthH: 1.12 * S,
        plinthTopY: 1.56 * S,
        coreW: 5.4 * S,
        deckBotY: deckBotYVal,
        deckH: deckHVal,
        deckTopY: deckTopYVal,
        coreH: deckBotYVal - 1.50 * S,
        rDeck: 7.4 * S,
        rSubDeck: 6.45 * S,
        mastX: -5.35 * S,
        mastZ: -4.15 * S,
        mastH: mastHVal,
        mastTopY: deckTopYVal + mastHVal,
        kioskX: 5.45 * S,
        kioskZ: -3.75 * S,
        kioskW: 3.1 * S,
        kioskH: 2.85 * S,
        kioskD: 2.7 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matConcrete = makeMat('mat_hp_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matAsphalt = makeMat('mat_hp_asphalt', 'primary_surface', {
        color: pal.asphalt, roughness: 0.84, metalness: 0.03, microTexture: true, microKind: 'stone'
    });
    const matSteel = makeMat('mat_hp_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'panel_lines'
    });
    const matDark = makeMat('mat_hp_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.66, metalness: 0.16, microTexture: true, microKind: 'panel_lines'
    });
    const matSafety = makeMat('mat_hp_safety', 'cloth_accent', {
        color: pal.safety, roughness: 0.44, metalness: 0.06
    });
    const matRescue = makeMat('mat_hp_rescue', 'cloth_accent', {
        color: pal.rescue, roughness: 0.46, metalness: 0.05
    });
    const matGlass = makeMat('mat_hp_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.54, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_hp_approach_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_hp_obstruction_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.12, metalness: 0.08,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.45,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civil_aviation;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hp_concrete) matByName.mat_hp_concrete.color.set(p.concrete);
        if (matByName.mat_hp_asphalt) matByName.mat_hp_asphalt.color.set(p.asphalt);
        if (matByName.mat_hp_steel) matByName.mat_hp_steel.color.set(p.steel);
        if (matByName.mat_hp_dark) matByName.mat_hp_dark.color.set(p.dark);
        if (matByName.mat_hp_safety) matByName.mat_hp_safety.color.set(p.safety);
        if (matByName.mat_hp_rescue) matByName.mat_hp_rescue.color.set(p.rescue);
        if (matByName.mat_hp_glass) matByName.mat_hp_glass.color.set(p.glass);
        if (matByName.mat_hp_approach_glow) {
            matByName.mat_hp_approach_glow.color.set(g);
            setDayEmissive(matByName.mat_hp_approach_glow, g, 0.38);
            setNightEmissive(matByName.mat_hp_approach_glow, g, 1.75);
        }
        if (matByName.mat_hp_obstruction_beacon) {
            matByName.mat_hp_obstruction_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_hp_obstruction_beacon, p.beacon, 0.45);
            setNightEmissive(matByName.mat_hp_obstruction_beacon, p.beacon, 1.85);
        }
    });

    const makeOctagonPts = (radius) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const ang = (i + 0.5) * (Math.PI * 2 / 8);
            pts.push([Math.cos(ang) * radius, Math.sin(ang) * radius]);
        }
        return pts;
    };

    // 1. Stepped Foundation Apron & Plinth Base
    const apron = markNamedPart(makeMesh('helipad_base_apron', makeRoundedBox(L.apronW, L.apronH, L.apronW, 0.10 * S, 2, L.smooth), matDark));
    apron.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(apron);

    const plinth = markNamedPart(makeMesh('helipad_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.14 * S, 2, L.smooth, 0.96), matConcrete));
    plinth.position.set(0, L.apronH + L.plinthH * 0.5 - 0.04 * S, 0);
    animGroup.add(plinth);

    const pierGeo = makeRoundedBox(1.15 * S, L.plinthH + 0.42 * S, 1.15 * S, 0.10 * S, 2, L.smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pier = makeMesh(`helipad_corner_pier_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pierGeo, matDark);
            pier.position.set(sx * (L.plinthW * 0.43), L.apronH + (L.plinthH + 0.42 * S) * 0.5 - 0.06 * S, sz * (L.plinthW * 0.43));
            animGroup.add(pier);
        }
    }
    pierGeo.dispose();

    // 2. Central Elevator & Support Core Tower
    const coreShaft = markNamedPart(makeMesh(
        'helipad_core_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.coreW, L.coreH, L.coreW, 0.18 * S, 2, L.smooth, 0.90)),
        matConcrete
    ));
    coreShaft.position.set(0, L.plinthTopY + L.coreH * 0.5 - 0.06 * S, 0);
    animGroup.add(coreShaft);

    const entryPortal = markNamedPart(makeMesh(
        'helipad_entry_vestibule',
        makeRecessedPanel(2.75 * S, 2.55 * S, 0.72 * S, 0.28 * S, 0.46 * S, 0.06 * S),
        matDark
    ));
    entryPortal.position.set(0, L.plinthTopY + 1.24 * S, L.coreW * 0.5 + 0.14 * S);
    animGroup.add(entryPortal);

    const entryCanopy = makeMesh('helipad_entry_canopy', makeRoundedBox(3.2 * S, 0.24 * S, 1.05 * S, 0.06 * S, 1, L.smooth), matSteel);
    entryCanopy.position.set(0, L.plinthTopY + 2.64 * S, L.coreW * 0.5 + 0.48 * S);
    animGroup.add(entryCanopy);

    const matSignDecal = makeCanvasDecal('mat_hp_entry_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.safety;
        ctx2d.fillRect(0, 0, w, 26);
        ctx2d.fillRect(0, h - 26, w, 26);
        ctx2d.strokeStyle = '#E8EEF5';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 34, w - 28, h - 68);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HELIPORT 01', w * 0.5, h * 0.46, w - 64);
        ctx2d.fillStyle = pal.safety;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('ELEVATED LANDING DECK', w * 0.5, h * 0.72, w - 80);
    }, { width: 512, height: 192, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.14, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });
    mountSurfaceDecal('helipad_entry_plaque', coreShaft, matSignDecal, [3.1 * S, 1.02 * S], {
        face: '+z', offsetUV: [0, -L.coreH * 0.14], surfaceOffset: 0.028 * S, parent: animGroup
    });

    // Horizontal architectural collar rings & vertical corner ribs
    const ringGeo = makeRoundedBox(1, 0.42 * S, 1, 0.08 * S, 1, L.smooth);
    for (let bi = 1; bi <= 3; bi++) {
        const t = bi / 4;
        const bw = L.coreW * (1 - 0.10 * t) + 0.34 * S;
        const band = makeMesh(`helipad_core_band_${bi}`, ringGeo, bi === 3 ? matSteel : matDark);
        band.scale.set(bw, 1, bw);
        band.position.set(0, L.plinthTopY + L.coreH * t, 0);
        animGroup.add(band);
    }
    ringGeo.dispose();

    const ribGeo = makeRoundedBox(0.46 * S, L.coreH * 0.90, 0.46 * S, 0.07 * S, 1, L.smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rib = makeMesh(`helipad_core_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matDark);
            rib.position.set(sx * (L.coreW * 0.46), L.plinthTopY + L.coreH * 0.48, sz * (L.coreW * 0.46));
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    // Back-3/4 Industrial Utility Conduits & Service Cabinets
    const backCabGeo = makeRoundedBox(1.55 * S, 1.95 * S, 0.68 * S, 0.08 * S, 1, L.smooth);
    for (const sx of [-1, 1]) {
        const cab = makeMesh(`helipad_service_cabinet_${sx > 0 ? 'l' : 'r'}`, backCabGeo, matSteel);
        cab.position.set(sx * 1.35 * S, L.plinthTopY + 0.96 * S, -(L.coreW * 0.5 + 0.22 * S));
        animGroup.add(cab);
    }
    backCabGeo.dispose();

    for (let pi = 0; pi < 3; pi++) {
        const px = (-0.85 + pi * 0.85) * S;
        const pz = -(L.coreW * 0.5 + 0.18 * S);
        makeStrutBetween(
            `helipad_utility_conduit_${pi + 1}`,
            [px, L.plinthTopY + 1.65 * S, pz],
            [px, L.deckBotY + 0.25 * S, pz * 0.94],
            0.12 * S, matSteel, { embed: 0.14 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // 3. Cantilevered Octagonal Sub-Deck, Support Struts & Main Landing Deck
    const subDeckGeo = makeBeveledExtrude(makeOctagonPts(L.rSubDeck), 0.56 * S, 0.07 * S, { axis: 'y', bevelSegments: 2 });
    const subDeck = markNamedPart(makeMesh('helipad_sub_deck_girder', subDeckGeo, matDark));
    subDeck.position.set(0, L.deckBotY + 0.28 * S, 0);
    animGroup.add(subDeck);
    subDeckGeo.dispose();

    const mainDeckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rDeck), 0.86 * S, 0.09 * S, { axis: 'y', bevelSegments: 2 }));
    const mainDeck = markNamedPart(makeMesh('helipad_landing_deck', mainDeckGeo, matAsphalt));
    mainDeck.position.set(0, L.deckBotY + 0.95 * S, 0);
    animGroup.add(mainDeck);
    mainDeckGeo.dispose();

    // 8 Diagonal Heavy Steel Cantilever Struts bridging Core to Sub-Deck
    for (let si = 0; si < 8; si++) {
        const ang = (si + 0.5) * (Math.PI * 2 / 8);
        const ax = Math.cos(ang) * (L.coreW * 0.44);
        const az = Math.sin(ang) * (L.coreW * 0.44);
        const bx = Math.cos(ang) * (L.rSubDeck * 0.86);
        const bz = Math.sin(ang) * (L.rSubDeck * 0.86);
        makeStrutBetween(
            `helipad_cantilever_strut_${si + 1}`,
            [ax, L.deckBotY - 4.35 * S, az],
            [bx, L.deckBotY + 0.24 * S, bz],
            [0.24 * S, 0.20 * S], matSteel, { embed: 0.22 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // Hero 512x512 Top-Down Helipad TLOF "H" Marking Decal
    const matHelipadH = makeCanvasDecal('mat_hp_deck_h_marking', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#2B313B';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.49, 0, Math.PI * 2);
        ctx2d.fill();

        // Outer yellow TLOF safety ring
        ctx2d.strokeStyle = '#F2BC2E';
        ctx2d.lineWidth = 22;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();

        // Inner dashed aiming circle
        ctx2d.save();
        ctx2d.strokeStyle = '#EDF3FA';
        ctx2d.lineWidth = 8;
        ctx2d.setLineDash([22, 16]);
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.restore();

        // Bold crisp white "H"
        ctx2d.fillStyle = '#F7FAFD';
        const barW = w * 0.088;
        const barH = h * 0.42;
        const spanW = w * 0.28;
        ctx2d.fillRect(cx - spanW * 0.5 - barW * 0.5, cy - barH * 0.5, barW, barH);
        ctx2d.fillRect(cx + spanW * 0.5 - barW * 0.5, cy - barH * 0.5, barW, barH);
        ctx2d.fillRect(cx - spanW * 0.5, cy - barW * 0.45, spanW, barW * 0.9);

        // Max weight & pad rating label
        ctx2d.fillStyle = '#F2BC2E';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('12t', cx, cy + h * 0.30, w * 0.24);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.78, metalness: 0.02 });

    const padDecalDiam = L.rDeck * 1.56;
    mountSurfaceDecal('helipad_h_marking_decal', mainDeck, matHelipadH, [padDecalDiam, padDecalDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.022 * S, parent: animGroup
    });

    // 8 Perimeter Low-Profile Touchdown Guide Lights & Yellow Curb Bumpers
    const lightPodGeo = makeRoundedBox(0.52 * S, 0.24 * S, 0.52 * S, 0.06 * S, 1, L.smooth);
    const lightLensGeo = new THREE.SphereGeometry(0.16 * S, 8, 6);
    const curbGeo = makeRoundedBox(3.2 * S, 0.22 * S, 0.34 * S, 0.05 * S, 1, L.smooth);
    for (let li = 0; li < 8; li++) {
        const angV = (li + 0.5) * (Math.PI * 2 / 8);
        const lx = Math.cos(angV) * (L.rDeck * 0.90);
        const lz = Math.sin(angV) * (L.rDeck * 0.90);
        const pod = makeMesh(`helipad_perimeter_light_${li + 1}`, lightPodGeo, matDark);
        pod.position.set(lx, L.deckTopY + 0.09 * S, lz);
        pod.rotation.y = -angV;
        animGroup.add(pod);

        const lens = makeMesh(`helipad_perimeter_lens_${li + 1}`, lightLensGeo, matGlow, false);
        lens.position.set(lx, L.deckTopY + 0.21 * S, lz);
        animGroup.add(lens);

        const angEdge = li * (Math.PI * 2 / 8);
        const ex = Math.cos(angEdge) * (L.rDeck * 0.89);
        const ez = Math.sin(angEdge) * (L.rDeck * 0.89);
        const curb = makeMesh(`helipad_deck_curb_${li + 1}`, curbGeo, li % 2 === 0 ? matSafety : matSteel);
        curb.position.set(ex, L.deckTopY + 0.08 * S, ez);
        curb.rotation.y = -angEdge + Math.PI * 0.5;
        animGroup.add(curb);
    }
    lightPodGeo.dispose(); lightLensGeo.dispose(); curbGeo.dispose();

    // 4. Asymmetric Rear-Left Communications & Aviation Beacon Mast
    const mastSponson = markNamedPart(makeMesh(
        'helipad_mast_sponson',
        makeRoundedBox(2.4 * S, 0.72 * S, 2.4 * S, 0.10 * S, 2, L.smooth),
        matDark
    ));
    mastSponson.position.set(L.mastX, L.deckTopY - 0.32 * S, L.mastZ);
    animGroup.add(mastSponson);

    makeStrutBetween('helipad_mast_sponson_strut_1', [-L.coreW * 0.42, L.deckBotY - 3.6 * S, -L.coreW * 0.42], [L.mastX, L.deckTopY - 0.52 * S, L.mastZ], 0.20 * S, matSteel, { embed: 0.20 * S, parent: animGroup });
    makeStrutBetween('helipad_mast_sponson_strut_2', [-L.rSubDeck * 0.65, L.deckBotY + 0.22 * S, -L.rSubDeck * 0.48], [L.mastX, L.deckTopY - 0.42 * S, L.mastZ], 0.16 * S, matSteel, { embed: 0.18 * S, parent: animGroup });

    const mastPole = markNamedPart(makeMesh(
        'helipad_comms_mast',
        bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, L.mastH, 1.18 * S, 0.12 * S, 2, L.smooth, 0.42)),
        matSteel
    ));
    mastPole.position.set(L.mastX, L.deckTopY + L.mastH * 0.5 - 0.12 * S, L.mastZ);
    animGroup.add(mastPole);

    const mastRibbonGeo = wrapRibbonOnSurface(
        (y, t) => (0.64 * S) * (1 - 0.56 * t) + 0.05 * S,
        L.deckTopY + 1.0 * S, L.mastTopY - 1.2 * S,
        { turns: 2.0, samples: 28, thickness: 0.09 * S, width: 0.32 * S, embed: 0.02 * S }
    );
    const mastRibbon = markNamedPart(makeMesh('helipad_mast_warning_ribbon', mastRibbonGeo, matRescue));
    mastRibbon.position.set(L.mastX, 0, L.mastZ);
    animGroup.add(mastRibbon);
    mastRibbonGeo.dispose();

    const crossBarGeo = makeRoundedBox(2.6 * S, 0.20 * S, 0.24 * S, 0.04 * S, 1, L.smooth);
    for (let ci = 0; ci < 3; ci++) {
        const cy = L.deckTopY + L.mastH * (0.42 + ci * 0.22);
        const bar = makeMesh(`helipad_mast_crossbar_${ci + 1}`, crossBarGeo, matDark);
        bar.scale.set(1 - ci * 0.18, 1, 1);
        bar.position.set(L.mastX, cy, L.mastZ);
        bar.rotation.y = ci * (Math.PI * 0.33);
        animGroup.add(bar);
    }
    crossBarGeo.dispose();

    const radomeGeo = makeLatheProfile([
        [0, 0], [0.58 * S, 0.04 * S], [0.78 * S, 0.42 * S],
        [0.72 * S, 0.92 * S], [0.36 * S, 1.24 * S], [0, 1.32 * S]
    ], 14);
    const radome = markNamedPart(makeMesh('helipad_mast_radome', radomeGeo, matConcrete));
    radome.position.set(L.mastX + 0.72 * S, L.deckTopY + L.mastH * 0.68, L.mastZ + 0.25 * S);
    animGroup.add(radome);
    radomeGeo.dispose();

    const mastTipBeacon = markNamedPart(makeMesh('helipad_aviation_beacon', new THREE.SphereGeometry(0.36 * S, 10, 8), matBeacon, false));
    mastTipBeacon.position.set(L.mastX, L.mastTopY + 0.22 * S, L.mastZ);
    animGroup.add(mastTipBeacon);

    // 5. Structure Knob: Asymmetric Side ATC Control Kiosk, Windsock & Fire Monitor
    if (hasControlKiosk) {
        const kioskDeck = markNamedPart(makeMesh(
            'helipad_kiosk_sponson',
            makeRoundedBox(L.kioskW + 0.75 * S, 0.68 * S, L.kioskD + 0.75 * S, 0.10 * S, 2, L.smooth),
            matDark
        ));
        kioskDeck.position.set(L.kioskX, L.deckTopY - 0.30 * S, L.kioskZ);
        animGroup.add(kioskDeck);

        makeStrutBetween('helipad_kiosk_strut_1', [L.coreW * 0.42, L.deckBotY - 3.8 * S, -L.coreW * 0.38], [L.kioskX, L.deckTopY - 0.52 * S, L.kioskZ], 0.22 * S, matSteel, { embed: 0.22 * S, parent: animGroup });
        makeStrutBetween('helipad_kiosk_strut_2', [L.rSubDeck * 0.62, L.deckBotY + 0.22 * S, -L.rSubDeck * 0.42], [L.kioskX, L.deckTopY - 0.42 * S, L.kioskZ], 0.16 * S, matSteel, { embed: 0.18 * S, parent: animGroup });

        const kioskBase = markNamedPart(makeMesh(
            'helipad_atc_kiosk_base',
            makeRoundedBox(L.kioskW, L.kioskH * 0.46, L.kioskD, 0.10 * S, 2, L.smooth),
            matConcrete
        ));
        kioskBase.position.set(L.kioskX, L.deckTopY + L.kioskH * 0.23 - 0.04 * S, L.kioskZ);
        animGroup.add(kioskBase);

        const kioskGlass = markNamedPart(makeMesh(
            'helipad_atc_kiosk_glass',
            makeRoundedBox(L.kioskW * 0.94, L.kioskH * 0.44, L.kioskD * 0.94, 0.08 * S, 2, L.smooth, 1.12),
            matGlass, false
        ));
        kioskGlass.position.set(L.kioskX, L.deckTopY + L.kioskH * 0.66 - 0.06 * S, L.kioskZ);
        animGroup.add(kioskGlass);

        const kioskRoof = markNamedPart(makeMesh(
            'helipad_atc_kiosk_roof',
            makeRoundedBox(L.kioskW * 1.18, 0.34 * S, L.kioskD * 1.18, 0.08 * S, 2, L.smooth),
            matDark
        ));
        kioskRoof.position.set(L.kioskX, L.deckTopY + L.kioskH * 0.92, L.kioskZ);
        animGroup.add(kioskRoof);

        const kioskDesk = makeMesh('helipad_atc_console', makeRoundedBox(L.kioskW * 0.62, 0.56 * S, 0.65 * S, 0.06 * S, 1, L.smooth), matDark);
        kioskDesk.position.set(L.kioskX, L.deckTopY + L.kioskH * 0.54, L.kioskZ + 0.32 * S);
        animGroup.add(kioskDesk);

        const kioskHud = makeMesh('helipad_atc_hud_glow', makeRoundedBox(L.kioskW * 0.48, 0.24 * S, 0.10 * S, 0.03 * S, 1, L.smooth), matGlow, false);
        kioskHud.position.set(L.kioskX, L.deckTopY + L.kioskH * 0.66, L.kioskZ + 0.52 * S);
        animGroup.add(kioskHud);

        // Aviation Windsock on Front-Right Deck Edge
        const wsX = 5.65 * S;
        const wsZ = 3.25 * S;
        const wsPoleH = 3.2 * S;
        makeStrutBetween('helipad_windsock_pole', [wsX, L.deckTopY - 0.10 * S, wsZ], [wsX, L.deckTopY + wsPoleH, wsZ], 0.09 * S, matSteel, { embed: 0.10 * S, parent: animGroup });

        const sockGeo = makeTaperedTube([
            [wsX + 0.10 * S, L.deckTopY + wsPoleH - 0.08 * S, wsZ],
            [wsX + 0.95 * S, L.deckTopY + wsPoleH - 0.20 * S, wsZ + 0.22 * S],
            [wsX + 1.85 * S, L.deckTopY + wsPoleH - 0.46 * S, wsZ + 0.45 * S]
        ], [0.34 * S, 0.24 * S, 0.14 * S], 14, 10, { capEnds: false });
        animGroup.add(markNamedPart(makeMesh('helipad_windsock_cone', sockGeo, matSafety)));
        sockGeo.dispose();

        // Fire-Suppression Foam Monitor on Front-Left Edge
        const fireBox = markNamedPart(makeMesh('helipad_fire_station', makeRoundedBox(1.05 * S, 1.15 * S, 0.78 * S, 0.08 * S, 1, L.smooth), matRescue));
        fireBox.position.set(-5.35 * S, L.deckTopY + 0.55 * S, 3.35 * S);
        fireBox.rotation.y = Math.PI * 0.25;
        animGroup.add(fireBox);
    }

    // 6. Structure Knob: Perimeter Safety Netting Frames & Approach Floodlights
    if (hasFloodlights) {
        const netBarGeo = makeRoundedBox(4.8 * S, 0.14 * S, 0.18 * S, 0.04 * S, 1, L.smooth);
        for (let ni = 0; ni < 8; ni++) {
            const angEdge = ni * (Math.PI * 2 / 8);
            const rInner = L.rDeck * 0.91;
            const rOuter = L.rDeck * 1.07;
            const nx = Math.cos(angEdge) * rOuter;
            const nz = Math.sin(angEdge) * rOuter;
            const rail = makeMesh(`helipad_safety_net_rail_${ni + 1}`, netBarGeo, matSteel);
            rail.position.set(nx, L.deckTopY + 0.14 * S, nz);
            rail.rotation.y = -angEdge + Math.PI * 0.5;
            animGroup.add(rail);

            for (const off of [-1.45 * S, 1.45 * S]) {
                const tx = -Math.sin(angEdge) * off;
                const tz = Math.cos(angEdge) * off;
                makeStrutBetween(
                    `helipad_safety_net_arm_${ni + 1}_${off > 0 ? 'l' : 'r'}`,
                    [Math.cos(angEdge) * rInner + tx, L.deckTopY - 0.14 * S, Math.sin(angEdge) * rInner + tz],
                    [nx + tx, L.deckTopY + 0.14 * S, nz + tz],
                    0.07 * S, matDark, { embed: 0.08 * S, radialSeg: 6, parent: animGroup }
                );
            }
        }
        netBarGeo.dispose();

        // 4 Ground Plinth Floodlight Stanchions
        const floodPostGeo = makeRoundedBox(0.54 * S, 0.92 * S, 0.54 * S, 0.08 * S, 1, L.smooth);
        const floodLensGeo = new THREE.SphereGeometry(0.22 * S, 8, 6);
        for (const [fx, fz] of [[-0.84, 0.84], [0.84, 0.84], [-0.84, -0.84], [0.84, -0.84]]) {
            const post = makeMesh(`helipad_plinth_flood_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, floodPostGeo, matDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.26 * S, embed: 0.04 * S });
            animGroup.add(post);

            const lens = makeMesh(`helipad_plinth_flood_lens_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, floodLensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.52 * S, post.position.z);
            animGroup.add(lens);
        }
        floodPostGeo.dispose(); floodLensGeo.dispose();
    }

    // 7. Standard Landmark Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.coreW * 0.5 + 0.95 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.deckTopY + 0.02 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', animGroup, [L.mastX, L.mastTopY + 0.45 * S, L.mastZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addCollider({
        name: 'col_helipad_core',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckBotY * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.deckBotY * 0.5, L.plinthW * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_helipad_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckBotY + L.deckH * 0.5, 0],
        halfExtents: [L.rDeck, L.deckH * 0.5 + 0.15 * S, L.rDeck],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_helipad_mast',
        type: 'box',
        parentNode: animGroup,
        center: [L.mastX, L.deckTopY + L.mastH * 0.5, L.mastZ],
        halfExtents: [1.35 * S, L.mastH * 0.5 + 0.25 * S, 1.35 * S],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}