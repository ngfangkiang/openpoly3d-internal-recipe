// Asset: holo_dome | Pack: cyberpunk_district | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Pivot: bottom-center
// Sculpted cybernetic holographic projection dome with counter-rotating gyro rings & comms array.

export const meta = {
    id: 'holo_dome',
    name: 'Cyber Holo Dome',
    pack: 'cyberpunk_district',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'rotary_core', 'equippable_sockets'],
    sceneTags: ['building', 'dome', 'hologram', 'scifi', 'cyberpunk', 'observatory', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neon_cobalt', options: ['neon_cobalt', 'crimson_syndicate', 'emerald_bio'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        domeRadius: { type: 'number', group: 'proportion', default: 2.2, min: 1.8, max: 2.6, step: 0.2 },
        hasCommsArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cobalt Holo Dome', values: { colorway: 'neon_cobalt', accentColor: '', domeRadius: 2.2, hasCommsArray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Relay Pod', values: { colorway: 'neon_cobalt', accentColor: '', domeRadius: 1.8, hasCommsArray: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Syndicate Citadel Dome', values: { colorway: 'crimson_syndicate', accentColor: '', domeRadius: 2.6, hasCommsArray: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Nightfall Holo Core', values: { colorway: 'emerald_bio', accentColor: '#00E5FF', domeRadius: 2.4, hasCommsArray: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Civic Observatory', values: { colorway: 'crimson_syndicate', accentColor: '#FF9E2C', domeRadius: 2.4, hasCommsArray: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cyber_neon_kiosk', 'cyber_hover_drone', 'cyber_comms_tower', 'cyber_data_terminal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerJoint,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neon_cobalt', 'crimson_syndicate', 'emerald_bio'], 'neon_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const domeRadius = clamp(options.domeRadius, 1.8, 2.6, 2.2);
    const hasCommsArray = options.hasCommsArray !== undefined ? Boolean(options.hasCommsArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, domeRadius, hasCommsArray, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        neon_cobalt: { hull: '#D8E2EC', trim: '#2E3746', plinth: '#4A525E', glow: '#00E5FF', beacon: '#FF9E2C', glass: '#8FD3F4' },
        crimson_syndicate: { hull: '#DFD8D6', trim: '#382B32', plinth: '#4E494D', glow: '#FF3B6B', beacon: '#00E5FF', glass: '#B5C8E0' },
        emerald_bio: { hull: '#D9E6DF', trim: '#2B3E39', plinth: '#475450', glow: '#38F29A', beacon: '#FFBE42', glass: '#9AE6D4' }
    };
    const pal = PALETTES[colorway] || PALETTES.neon_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDome = domeRadius * S;
    const plinthH = 0.26 * S;
    const upperPlinthH = 0.16 * S;
    const drumBaseY = plinthH + upperPlinthH - 0.02 * S;
    const drumH = 0.96 * S;
    const drumTopY = drumBaseY + drumH;
    const domeH = rDome * 0.92;
    const domeTopY = drumTopY + domeH;
    const rBaseBot = rDome + 0.24 * S;
    const rBaseTop = rDome + 0.06 * S;
    const rPlinth = rBaseBot + 0.52 * S;
    const entryW = Math.min(1.48 * S, rDome * 0.72);
    const entryH = 1.44 * S;
    const entryD = 0.88 * S;
    const entryCenterZ = rBaseBot + entryD * 0.24;
    const entryFrontZ = entryCenterZ + entryD * 0.5;
    const coreCenterY = drumTopY + domeH * 0.40;

    const L = strictLayout({
        S,
        rDome,
        domeH,
        plinthH,
        upperPlinthH,
        rPlinth,
        rBaseBot,
        rBaseTop,
        drumBaseY,
        drumH,
        drumTopY,
        domeTopY,
        entryW,
        entryH,
        entryD,
        entryCenterZ,
        entryFrontZ,
        coreCenterY,
        rCore: rDome * 0.20,
        rInnerRing: rDome * 0.42,
        rOuterRing: rDome * 0.58,
        rOculus: rDome * 0.24,
        hasCommsArray
    });

    const matPlinth = makeMat('mat_dome_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matHull = makeMat('mat_dome_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.54, metalness: 0.08, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_dome_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.24, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_dome_metal', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matGlass = makeMat('mat_dome_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.18,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide, transparentLayer: 'outer'
    });
    const matHoloCore = makeMat('mat_dome_holo_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_dome_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.16, metalness: 0.08,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.35 : 0.24,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.24,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.35
    });

    registerMaterialEffect(matHoloCore, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neon_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dome_plinth) matByName.mat_dome_plinth.color.set(p.plinth);
        if (matByName.mat_dome_hull) matByName.mat_dome_hull.color.set(p.hull);
        if (matByName.mat_dome_trim) matByName.mat_dome_trim.color.set(p.trim);
        if (matByName.mat_dome_glass) matByName.mat_dome_glass.color.set(p.glass);
        if (matByName.mat_dome_holo_core) {
            matByName.mat_dome_holo_core.color.set(g);
            setDayEmissive(matByName.mat_dome_holo_core, g, 0.42);
            setNightEmissive(matByName.mat_dome_holo_core, g, 1.55);
        }
        if (matByName.mat_dome_beacon) {
            matByName.mat_dome_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_dome_beacon, p.beacon, 0.24);
            setNightEmissive(matByName.mat_dome_beacon, p.beacon, 1.35);
        }
    });

    const segRadial = lodSeg(24, 14);
    const segOct = 12;

    // 1. Stepped Plinth & Armored Base Drum
    const lowerPlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.72],
        [L.rPlinth - 0.06 * S, L.plinthH],
        [0, L.plinthH]
    ], segOct));
    const lowerPlinth = markNamedPart(makeMesh('holo_plinth_lower', lowerPlinthGeo, matPlinth));
    animGroup.add(lowerPlinth);

    const upperPlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.02 * S],
        [L.rPlinth - 0.16 * S, L.plinthH - 0.02 * S],
        [L.rPlinth - 0.18 * S, L.plinthH + L.upperPlinthH * 0.78],
        [L.rPlinth - 0.24 * S, L.plinthH + L.upperPlinthH],
        [0, L.plinthH + L.upperPlinthH]
    ], segOct));
    const upperPlinth = markNamedPart(makeMesh('holo_plinth_upper', upperPlinthGeo, matTrim));
    animGroup.add(upperPlinth);

    const rChamber = L.rDome - 0.16 * S;
    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.drumBaseY],
        [L.rBaseBot, L.drumBaseY],
        [L.rBaseBot, L.drumBaseY + 0.16 * S],
        [L.rBaseTop + 0.05 * S, L.drumTopY - 0.12 * S],
        [L.rBaseTop, L.drumTopY],
        [rChamber + 0.04 * S, L.drumTopY],
        [rChamber, L.drumTopY - 0.22 * S],
        [0, L.drumTopY - 0.22 * S]
    ], segRadial));
    const baseDrum = markNamedPart(makeMesh('holo_base_drum', drumGeo, matHull));
    animGroup.add(baseDrum);

    const collarGeo = makeLatheProfile([
        [L.rDome - 0.04 * S, L.drumTopY - 0.05 * S],
        [L.rBaseTop + 0.10 * S, L.drumTopY - 0.05 * S],
        [L.rBaseTop + 0.10 * S, L.drumTopY + 0.09 * S],
        [L.rDome - 0.02 * S, L.drumTopY + 0.11 * S],
        [L.rDome - 0.04 * S, L.drumTopY - 0.05 * S]
    ], segRadial);
    const collarRing = markNamedPart(makeMesh('holo_equator_collar', collarGeo, matTrim));
    animGroup.add(collarRing);

    // 6 Radial Armored Buttresses framing the drum
    const buttressAngles = [52, 114, 162, -162, -114, -52];
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, L.drumH + 0.18 * S, 0.44 * S, 0.045 * S, 2, 2.45, 0.84));
    const buttressGlowGeo = makeRoundedBox(0.10 * S, L.drumH * 0.56, 0.06 * S, 0.015 * S, 1, 2.5);
    for (let i = 0; i < buttressAngles.length; i++) {
        const ang = (buttressAngles[i] * Math.PI) / 180;
        const rMid = L.rBaseTop + 0.06 * S;
        const bx = Math.sin(ang) * rMid;
        const bz = Math.cos(ang) * rMid;
        const buttress = makeMesh(`holo_buttress_${i + 1}`, buttressGeo, matTrim);
        buttress.position.set(bx, L.drumBaseY + L.drumH * 0.50, bz);
        buttress.rotation.y = ang;
        animGroup.add(buttress);

        const strip = makeMesh(`holo_buttress_glow_${i + 1}`, buttressGlowGeo, matHoloCore, false);
        strip.position.set(Math.sin(ang) * (rMid + 0.21 * S), L.drumBaseY + L.drumH * 0.52, Math.cos(ang) * (rMid + 0.21 * S));
        strip.rotation.y = ang;
        animGroup.add(strip);
    }
    buttressGeo.dispose();
    buttressGlowGeo.dispose();

    // 2. Front Airlock Vestibule (+Z)
    const vestibuleMesh = markNamedPart(makeMesh(
        'holo_entry_vestibule',
        bakeConvexEdgeHighlight(makeRoundedBox(L.entryW, L.entryH, L.entryD, 0.06 * S, 2, 2.45, 0.92)),
        matHull
    ));
    vestibuleMesh.position.set(0, L.drumBaseY + L.entryH * 0.5, L.entryCenterZ);
    animGroup.add(vestibuleMesh);

    const doorD = 0.22 * S;
    const doorRecess = 0.14 * S;
    const doorFrame = markNamedPart(makeMesh(
        'holo_entry_door',
        makeRecessedPanel(L.entryW * 0.72, L.entryH * 0.72, doorD, 0.09 * S, doorRecess, 0.02 * S, { face: '+z' }),
        matTrim
    ));
    doorFrame.position.set(0, L.drumBaseY + L.entryH * 0.39, L.entryFrontZ + doorD * 0.5 - 0.03 * S);
    animGroup.add(doorFrame);

    const doorGlass = makeMesh('holo_entry_portal_glow', makeRoundedBox(L.entryW * 0.50, L.entryH * 0.52, 0.04 * S, 0.01 * S, 1, 2.5), matHoloCore, false);
    doorGlass.position.set(0, L.drumBaseY + L.entryH * 0.39, L.entryFrontZ + 0.03 * S);
    animGroup.add(doorGlass);

    const awningMesh = markNamedPart(makeMesh(
        'holo_entry_canopy',
        bakeConvexEdgeHighlight(makeRoundedBox(L.entryW + 0.24 * S, 0.14 * S, 0.56 * S, 0.03 * S, 2, 2.4)),
        matTrim
    ));
    awningMesh.position.set(0, L.drumBaseY + L.entryH + 0.02 * S, L.entryFrontZ + 0.14 * S);
    awningMesh.rotation.x = 0.18;
    animGroup.add(awningMesh);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `holo_awning_strut_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (L.entryW * 0.44), L.drumBaseY + L.entryH * 0.68, L.entryFrontZ - 0.04 * S],
            [sgn * (L.entryW * 0.44), L.drumBaseY + L.entryH - 0.03 * S, L.entryFrontZ + 0.34 * S],
            0.032 * S, matMetal, { parent: animGroup, embed: 0.025 * S }
        );
    }

    const step1 = makeMesh('holo_entry_step_upper', makeRoundedBox(L.entryW * 0.86, L.upperPlinthH * 0.72, 0.26 * S, 0.02 * S, 1, 2.5), matMetal);
    step1.position.set(0, L.plinthH + L.upperPlinthH * 0.34, L.entryFrontZ + 0.10 * S);
    const step2 = makeMesh('holo_entry_step_lower', makeRoundedBox(L.entryW * 0.94, L.plinthH * 0.56, 0.24 * S, 0.02 * S, 1, 2.5), matPlinth);
    step2.position.set(0, L.plinthH * 0.28, Math.min(L.entryFrontZ + 0.34 * S, L.rPlinth - 0.14 * S));
    animGroup.add(step1, step2);

    const bollardGeo = makeRoundedBox(0.14 * S, 0.42 * S, 0.14 * S, 0.025 * S, 1, 2.5);
    const bollardCapGeo = makeRoundedBox(0.11 * S, 0.08 * S, 0.11 * S, 0.02 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const bx = sgn * (L.entryW * 0.56 + 0.14 * S);
        const bz = Math.min(L.entryFrontZ + 0.12 * S, L.rPlinth - 0.26 * S);
        const bol = makeMesh(`holo_entry_bollard_${sgn > 0 ? 'l' : 'r'}`, bollardGeo, matTrim);
        bol.position.set(bx, L.drumBaseY + 0.20 * S, bz);
        const cap = makeMesh(`holo_bollard_light_${sgn > 0 ? 'l' : 'r'}`, bollardCapGeo, matBeacon, false);
        cap.position.set(bx, L.drumBaseY + 0.42 * S, bz);
        animGroup.add(bol, cap);
    }
    bollardGeo.dispose();
    bollardCapGeo.dispose();

    // 512px Civilization Motif Neon Lintel Sign
    const lintelDecalMat = makeCanvasDecal('mat_holo_lintel_sign', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
            bgColor: '#161C28', primaryColor: glowHex, accentColor: pal.beacon
        });
        ctx2d.fillStyle = '#EAF6FF';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HOLO-09', w * 0.5, h * 0.52, w * 0.82);
    }, {
        width: 512, height: 256, roughness: 0.22, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('holo_entry_lintel_decal', vestibuleMesh, lintelDecalMat, [L.entryW * 0.72, 0.26 * S], {
        face: '+z', offsetUV: [0, L.entryH * 0.34], surfaceOffset: 0.012 * S, parent: animGroup
    });

    // 3. Back-3/4 Rear Power Bulkhead & Conduits (-Z)
    const rearBay = markNamedPart(makeMesh(
        'holo_rear_reactor_bay',
        makeRecessedPanel(1.18 * S, 0.76 * S, 0.34 * S, 0.09 * S, 0.14 * S, 0.02 * S, { face: '-z' }),
        matTrim
    ));
    rearBay.position.set(0, L.drumBaseY + 0.44 * S, -(L.rBaseBot + 0.04 * S));
    animGroup.add(rearBay);

    const rearCoreBar = makeMesh('holo_rear_status_bar', makeRoundedBox(0.76 * S, 0.12 * S, 0.06 * S, 0.02 * S, 1, 2.5), matBeacon, false);
    rearCoreBar.position.set(0, L.drumBaseY + 0.52 * S, -(L.rBaseBot + 0.14 * S));
    animGroup.add(rearCoreBar);

    for (const sgn of [-1, 1]) {
        const pipePts = [
            [sgn * 0.42 * S, L.plinthH + 0.02 * S, -(L.rPlinth - 0.26 * S)],
            [sgn * 0.42 * S, L.drumBaseY + 0.24 * S, -(L.rBaseBot + 0.22 * S)],
            [sgn * 0.36 * S, L.drumBaseY + 0.58 * S, -(L.rBaseBot + 0.14 * S)],
            [sgn * 0.30 * S, L.drumBaseY + 0.66 * S, -(L.rBaseBot - 0.06 * S)]
        ];
        const pipe = makeMesh(`holo_rear_conduit_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(pipePts, 0.055 * S, 14, 8), matMetal);
        animGroup.add(pipe);
    }

    // 4. Geodesic Glass Dome, Structural Ribs & Apex Oculus
    const domePts = [[0, 0]];
    const domeArcSteps = lodSeg(14, 10);
    for (let k = 0; k <= domeArcSteps; k++) {
        const phi = (k / domeArcSteps) * Math.PI * 0.5;
        domePts.push([Math.cos(phi) * L.rDome, Math.sin(phi) * L.domeH]);
    }
    domePts.push([0, L.domeH]);
    const domeGlassGeo = makeLatheProfile(domePts, segRadial);
    const domeGlass = markNamedPart(makeMesh('holo_dome_glass', domeGlassGeo, matGlass, false));
    domeGlass.position.set(0, L.drumTopY - 0.02 * S, 0);
    animGroup.add(domeGlass);

    const ribCount = 6;
    for (let r = 0; r < ribCount; r++) {
        const az = ((r * 60 + 30) * Math.PI) / 180;
        const pts = [];
        const steps = 10;
        for (let k = 0; k <= steps; k++) {
            const t = k / steps;
            const phi = t * (Math.PI * 0.43);
            const rr = Math.cos(phi) * L.rDome + 0.028 * S;
            const yy = L.drumTopY + Math.sin(phi) * L.domeH - 0.02 * S;
            pts.push([Math.sin(az) * rr, yy, Math.cos(az) * rr]);
        }
        const rib = makeMesh(`holo_dome_rib_${r + 1}`, makeTaperedTube(pts, [0.065 * S, 0.055 * S, 0.042 * S], 14, 8, { profile: 'rect' }), matTrim);
        animGroup.add(rib);
    }

    // Mid-latitude structural tension ring
    const midPhi = Math.PI * 0.22;
    const rMidRing = Math.cos(midPhi) * L.rDome + 0.032 * S;
    const midRingY = L.drumTopY + Math.sin(midPhi) * L.domeH;
    const midRingPts = [];
    for (let k = 0; k < 24; k++) {
        const a = (k / 24) * Math.PI * 2;
        midRingPts.push([Math.cos(a) * rMidRing, midRingY, Math.sin(a) * rMidRing]);
    }
    const midTensionRing = markNamedPart(makeMesh(
        'holo_mid_tension_ring',
        makeTaperedTube(midRingPts, 0.036 * S, 28, 6, { closed: true, profile: 'rect' }),
        matMetal
    ));
    animGroup.add(midTensionRing);

    // Apex Oculus Crown (top-down focal anchor)
    const oculusGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.06 * S],
        [L.rOculus + 0.14 * S, -0.06 * S],
        [L.rOculus + 0.16 * S, 0.08 * S],
        [L.rOculus + 0.04 * S, 0.15 * S],
        [0, 0.15 * S]
    ], segOct));
    const apexOculus = markNamedPart(makeMesh('holo_apex_oculus', oculusGeo, matTrim));
    apexOculus.position.set(0, L.domeTopY - 0.04 * S, 0);
    animGroup.add(apexOculus);

    const apexLensGeo = makeLatheProfile([
        [0, 0],
        [L.rOculus * 0.72, 0],
        [L.rOculus * 0.56, 0.07 * S],
        [0, 0.09 * S]
    ], segOct);
    const apexLens = makeMesh('holo_apex_lens', apexLensGeo, matHoloCore, false);
    apexLens.position.set(0, L.domeTopY + 0.10 * S, 0);
    animGroup.add(apexLens);

    const finGeo = makeRoundedBox(0.08 * S, 0.14 * S, 0.34 * S, 0.02 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fa = (f * Math.PI) * 0.5 + Math.PI * 0.25;
        const fin = makeMesh(`holo_apex_fin_${f + 1}`, finGeo, matMetal);
        fin.position.set(Math.sin(fa) * (L.rOculus + 0.14 * S), L.domeTopY + 0.02 * S, Math.cos(fa) * (L.rOculus + 0.14 * S));
        fin.rotation.y = fa;
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 5. Internal Rotary Hologram Projector (rotary_mechanism rig)
    const projPedestalGeo = makeLatheProfile([
        [0, L.drumTopY - 0.24 * S],
        [L.rDome * 0.36, L.drumTopY - 0.24 * S],
        [L.rDome * 0.32, L.drumTopY - 0.02 * S],
        [L.rDome * 0.22, L.drumTopY + 0.18 * S],
        [0, L.drumTopY + 0.18 * S]
    ], segOct);
    const projPedestal = markNamedPart(makeMesh('holo_projector_pedestal', projPedestalGeo, matTrim));
    animGroup.add(projPedestal);

    const projLensGeo = makeLatheProfile([
        [0, 0],
        [L.rDome * 0.18, 0],
        [L.rDome * 0.14, 0.05 * S],
        [0, 0.06 * S]
    ], segOct);
    const projLens = makeMesh('holo_projector_emitter', projLensGeo, matHoloCore, false);
    projLens.position.set(0, L.drumTopY + 0.16 * S, 0);
    animGroup.add(projLens);

    // Outer Gyro Ring Pivot
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreCenterY, 0]));
    registerJoint(ringOuterPivot, {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y' }
    });
    const ringOuterOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_offset', { rot: [0.22, 0, 0.14] });
    const outerPts = [];
    for (let k = 0; k < 24; k++) {
        const a = (k / 24) * Math.PI * 2;
        outerPts.push([Math.cos(a) * L.rOuterRing, 0, Math.sin(a) * L.rOuterRing]);
    }
    const outerRingMesh = makeMesh('holo_gyro_ring_outer', makeTaperedTube(outerPts, 0.032 * S, 28, 6, { closed: true, profile: 'rect' }), matHoloCore, false);
    outerRingMesh.userData.allowFloat = true;
    ringOuterOffset.add(outerRingMesh);

    const nodeGeo = makeRoundedBox(0.11 * S, 0.08 * S, 0.11 * S, 0.02 * S, 1, 2.5);
    for (let n = 0; n < 4; n++) {
        const na = (n * Math.PI) * 0.5;
        const node = makeMesh(`holo_outer_node_${n + 1}`, nodeGeo, matMetal, false);
        node.position.set(Math.cos(na) * L.rOuterRing, 0, Math.sin(na) * L.rOuterRing);
        node.userData.allowFloat = true;
        ringOuterOffset.add(node);
    }
    nodeGeo.dispose();

    // Inner Gyro Ring Pivot
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreCenterY, 0]));
    registerJoint(ringInnerPivot, {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -22, spinAxis: 'y' }
    });
    const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', { rot: [-0.28, 0, -0.18] });
    const innerPts = [];
    for (let k = 0; k < 20; k++) {
        const a = (k / 20) * Math.PI * 2;
        innerPts.push([Math.cos(a) * L.rInnerRing, 0, Math.sin(a) * L.rInnerRing]);
    }
    const innerRingMesh = makeMesh('holo_gyro_ring_inner', makeTaperedTube(innerPts, 0.026 * S, 24, 6, { closed: true }), matBeacon, false);
    innerRingMesh.userData.allowFloat = true;
    ringInnerOffset.add(innerRingMesh);

    // Central Holographic Core Pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0]));
    registerJoint(corePivot, {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.05 * S, bobHz: 0.65 }
    });
    const coreGeo = makeFaceted(makeSmoothBlob(L.rCore, { wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.2 }));
    const coreMesh = markNamedPart(makeMesh('holo_core_crystal', coreGeo, matHoloCore, false));
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);

    const satGeo = makeFaceted(makeSmoothBlob(L.rCore * 0.24, { wSeg: 6, hSeg: 4, amp: 0.04 }));
    for (let s = 0; s < 3; s++) {
        const sa = (s * Math.PI * 2) / 3;
        const sat = makeMesh(`holo_core_satellite_${s + 1}`, satGeo, matBeacon, false);
        sat.position.set(Math.cos(sa) * (L.rCore * 1.65), (s - 1) * 0.10 * S, Math.sin(sa) * (L.rCore * 1.65));
        sat.userData.allowFloat = true;
        corePivot.add(sat);
    }
    satGeo.dispose();

    // 6. Hero Asymmetric Comms Array & Side Radiator/Billboard (structure knob)
    if (hasCommsArray) {
        // Left-Rear Comms Mast & Parabolic Dish (clamped inside plinth)
        const mastAng = (132 * Math.PI) / 180;
        const rMast = L.rPlinth - 0.44 * S;
        const mastX = Math.sin(mastAng) * rMast;
        const mastZ = Math.cos(mastAng) * rMast;
        const mastH = L.drumH + L.domeH * 0.88;

        const mastBase = makeMesh('holo_comms_base', makeRoundedBox(0.46 * S, 0.34 * S, 0.46 * S, 0.04 * S, 2, 2.5), matTrim);
        mastBase.position.set(mastX, L.drumBaseY + 0.16 * S, mastZ);
        animGroup.add(mastBase);

        const mastPylon = markNamedPart(makeMesh('holo_comms_mast', makeRoundedBox(0.18 * S, mastH, 0.18 * S, 0.03 * S, 2, 2.5, 0.72), matMetal));
        mastPylon.position.set(mastX, L.drumBaseY + mastH * 0.5 + 0.12 * S, mastZ);
        animGroup.add(mastPylon);

        makeStrutBetween(
            'holo_comms_brace',
            [Math.sin(mastAng) * (L.rBaseTop - 0.06 * S), L.drumTopY - 0.10 * S, Math.cos(mastAng) * (L.rBaseTop - 0.06 * S)],
            [mastX, L.drumTopY + 0.24 * S, mastZ],
            0.045 * S, matTrim, { parent: animGroup, embed: 0.03 * S }
        );

        const dishY = L.drumBaseY + mastH * 0.78;
        const dishGeo = makeLatheProfile([
            [0, 0],
            [0.34 * S, 0.12 * S],
            [0.38 * S, 0.16 * S],
            [0.34 * S, 0.19 * S],
            [0.06 * S, 0.06 * S],
            [0, 0.06 * S]
        ], 14);
        const dishMesh = markNamedPart(makeMesh('holo_comms_dish', dishGeo, matHull));
        dishMesh.position.set(mastX + 0.14 * S, dishY, mastZ - 0.10 * S);
        dishMesh.rotation.set(0.62, 0.68, -0.35);
        animGroup.add(dishMesh);

        const mastBeacon = makeMesh('holo_comms_beacon', makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBeacon, false);
        mastBeacon.position.set(mastX, L.drumBaseY + mastH + 0.16 * S, mastZ);
        animGroup.add(mastBeacon);

        // Right-Front Cooling Radiator & Holo Billboard (clamped inside plinth)
        const radAng = (-62 * Math.PI) / 180;
        const rRad = L.rPlinth - 0.44 * S;
        const radX = Math.sin(radAng) * rRad;
        const radZ = Math.cos(radAng) * rRad;

        const radHousing = markNamedPart(makeMesh('holo_radiator_unit', makeRoundedBox(0.52 * S, 0.74 * S, 0.40 * S, 0.04 * S, 2, 2.5), matTrim));
        radHousing.position.set(radX, L.drumBaseY + 0.36 * S, radZ);
        radHousing.rotation.y = radAng;
        animGroup.add(radHousing);

        const billboard = markNamedPart(makeMesh('holo_side_billboard', makeRoundedBox(0.68 * S, 0.44 * S, 0.08 * S, 0.02 * S, 2, 2.5), matTrim));
        billboard.position.set(radX, L.drumBaseY + 1.04 * S, radZ);
        billboard.rotation.y = radAng + 0.25;
        animGroup.add(billboard);

        makeStrutBetween(
            'holo_billboard_post',
            [radX, L.drumBaseY + 0.70 * S, radZ],
            [radX, L.drumBaseY + 0.86 * S, radZ],
            0.04 * S, matMetal, { parent: animGroup, embed: 0.03 * S }
        );

        const sideDecalMat = makeCanvasDecal('mat_holo_side_billboard', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
                bgColor: '#121923', primaryColor: glowHex, accentColor: pal.beacon
            });
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 64px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('NEXUS', w * 0.5, h * 0.52, w * 0.80);
        }, {
            width: 512, height: 320, roughness: 0.20, metalness: 0.12,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('holo_side_billboard_decal', billboard, sideDecalMat, [0.58 * S, 0.34 * S], {
            face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
        });
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, Math.min(L.entryFrontZ + 0.30 * S, L.rPlinth - 0.12 * S)], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, L.domeTopY + 0.16 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('port_a', animGroup, [0, L.drumBaseY + 0.44 * S, -(L.rBaseBot + 0.18 * S)], [0, Math.PI, 0], {
        accepts: ['pipe_port']
    });

    addAutoCollider([lowerPlinth, upperPlinth, baseDrum], { name: 'col_holo_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(domeGlass, { name: 'col_holo_dome', type: 'sphere', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(vestibuleMesh, { name: 'col_holo_entry', type: 'box', parentNode: animGroup, layer: 'architecture' });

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