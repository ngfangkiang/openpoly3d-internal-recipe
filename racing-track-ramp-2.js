// Asset: racing_track_ramp | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (8.0m grid-locked motorsport ramp) | Rig: static_diorama
// Features: Continuous beveled ramp deck, alternating apex kerbs, raised boost chevrons, steel truss bay, optional guardrails & tire stacks

export const meta = {
    id: 'racing_track_ramp',
    name: 'Racing Track Ramp',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_8m', 'tiling_surface', 'ramp_jump'],
    sceneTags: ['racing', 'track', 'ramp', 'motorsport', 'boost', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_gp', options: ['apex_gp', 'rally_tarmac', 'neon_drift'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rampHeight: { type: 'number', group: 'proportion', default: 1.60, min: 1.00, max: 2.20, step: 0.20 },
        chevronCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasSideBarriers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Apex GP Jump Ramp',
            values: { colorway: 'apex_gp', accentColor: '', rampHeight: 1.60, chevronCount: 4, hasSideBarriers: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Rally Launch',
            values: { colorway: 'rally_tarmac', accentColor: '', rampHeight: 1.00, chevronCount: 2, hasSideBarriers: false, nightMode: false }
        },
        grand_max: {
            label: 'Steep Grand Prix Ramp',
            values: { colorway: 'apex_gp', accentColor: '', rampHeight: 2.20, chevronCount: 6, hasSideBarriers: true, nightMode: false }
        },
        night_or_state: {
            label: 'Neon Drift Night Ramp',
            values: { colorway: 'neon_drift', accentColor: '#00E5FF', rampHeight: 1.60, chevronCount: 5, hasSideBarriers: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Rally Tarmac Ramp',
            values: { colorway: 'rally_tarmac', accentColor: '#FF9E2C', rampHeight: 1.80, chevronCount: 3, hasSideBarriers: false, nightMode: false }
        }
    },
    relatedAssets: ['racing_track_straight', 'racing_track_banked_turn', 'racing_start_gantry', 'racing_gt_supercar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_gp', 'rally_tarmac', 'neon_drift'], 'apex_gp');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rampHeight = clamp(options.rampHeight, 1.00, 2.20, 1.60);
    const chevronCount = clampInt(options.chevronCount, 2, 6, 4);
    const hasSideBarriers = options.hasSideBarriers !== undefined ? Boolean(options.hasSideBarriers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, rampHeight, chevronCount, hasSideBarriers, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'road_track_bridge', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apex_gp: {
            asphalt: '#2C313A', concrete: '#8A929E', kerbA: '#D63846', kerbB: '#F4F7FA',
            stripe: '#F5C43D', steel: '#B8C4D0', darkSteel: '#3A414A', rubber: '#252930', glow: '#FF9E2C'
        },
        rally_tarmac: {
            asphalt: '#3B3F46', concrete: '#968F82', kerbA: '#E07A2F', kerbB: '#EFE8DA',
            stripe: '#F2C94C', steel: '#9AA4AE', darkSteel: '#42474E', rubber: '#282A2E', glow: '#FF9E2C'
        },
        neon_drift: {
            asphalt: '#1E232D', concrete: '#3E4654', kerbA: '#FF3B6B', kerbB: '#DCE8F5',
            stripe: '#00E5FF', steel: '#7D8B9B', darkSteel: '#2B323D', rubber: '#1C2026', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_gp;
    const glowHex = resolveHex(accentColor, pal.glow);

    const slopeStartZ = -3.10;
    const slopeEndZ = 4.00;
    const slopeLen = slopeEndZ - slopeStartZ;
    const rampAngle = Math.atan2(rampHeight, slopeLen);
    const slopeHyp = Math.hypot(slopeLen, rampHeight);

    const L = strictLayout({
        snap: 8.0,
        halfSnap: 4.0,
        roadW: 5.60,
        shoulderW: 1.14,
        shoulderCenterX: 3.38,
        deckH: 0.22,
        rampH: rampHeight,
        deckThick: 0.26,
        slopeStartZ,
        slopeEndZ,
        slopeLen,
        slopeHyp,
        rampAngle,
        chevronCount,
        hasSideBarriers: hasSideBarriers ? 1 : 0,
        pierZ: 3.35,
        pierW: 0.92,
        pierD: 0.72,
        rTire: 0.21,
        rTireTube: 0.085,
        rBeacon: 0.075
    });

    const evalRampY = (z) => (z <= L.slopeStartZ ? L.deckH : L.deckH + ((z - L.slopeStartZ) / L.slopeLen) * L.rampH);

    const matAsphalt = makeMat('mat_ramp_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matConcrete = makeMat('mat_ramp_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.84, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matKerbA = makeMat('mat_ramp_kerb_a', 'primary_surface', {
        color: pal.kerbA, roughness: 0.48, metalness: 0.04
    });
    const matKerbB = makeMat('mat_ramp_kerb_b', 'secondary_trim', {
        color: pal.kerbB, roughness: 0.52, metalness: 0.03
    });
    const matStripe = makeMat('mat_ramp_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.46, metalness: 0.04
    });
    const matSteel = makeMat('mat_ramp_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matDarkSteel = makeMat('mat_ramp_dark_steel', 'metal_hardware', {
        color: pal.darkSteel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matRubber = makeMat('mat_ramp_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.78, metalness: 0.04,
        microTexture: true, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_ramp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_ramp_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1C222B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.kerbA;
        ctx.fillRect(0, 0, w, h * 0.16);
        ctx.fillRect(0, h * 0.84, w, h * 0.16);
        ctx.fillStyle = '#F4F7FA';
        for (let i = 0; i < 8; i++) {
            if (i % 2 === 0) ctx.fillRect(i * (w / 8), 0, w / 8, h * 0.16);
            else ctx.fillRect(i * (w / 8), h * 0.84, w / 8, h * 0.16);
        }
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX LAUNCH', w * 0.5, h * 0.44, w * 0.86);
        ctx.fillStyle = '#E6EDF5';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('SECTOR 01  >>>  JUMP', w * 0.5, h * 0.70, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.04, transparent: false, polygonOffset: true });

    const matEntryDecal = makeCanvasDecal('mat_ramp_entry_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const sq = w / 16;
        for (let row = 0; row < 2; row++) {
            for (let col = 0; col < 16; col++) {
                ctx.fillStyle = (row + col) % 2 === 0 ? '#F4F7FA' : '#1E232B';
                ctx.fillRect(col * sq, h * 0.22 + row * (h * 0.26), sq, h * 0.26);
            }
        }
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.06, w, h * 0.08);
        ctx.fillRect(0, h * 0.84, w, h * 0.08);
    }, { width: 512, height: 128, roughness: 0.62, metalness: 0.02, transparent: true, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_gp;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ramp_asphalt) matByName.mat_ramp_asphalt.color.set(p.asphalt);
        if (matByName.mat_ramp_concrete) matByName.mat_ramp_concrete.color.set(p.concrete);
        if (matByName.mat_ramp_kerb_a) matByName.mat_ramp_kerb_a.color.set(p.kerbA);
        if (matByName.mat_ramp_kerb_b) matByName.mat_ramp_kerb_b.color.set(p.kerbB);
        if (matByName.mat_ramp_stripe) matByName.mat_ramp_stripe.color.set(p.stripe);
        if (matByName.mat_ramp_steel) matByName.mat_ramp_steel.color.set(p.steel);
        if (matByName.mat_ramp_dark_steel) matByName.mat_ramp_dark_steel.color.set(p.darkSteel);
        if (matByName.mat_ramp_rubber) matByName.mat_ramp_rubber.color.set(p.rubber);
        if (matByName.mat_ramp_glow) {
            matByName.mat_ramp_glow.color.set(g);
            setDayEmissive(matByName.mat_ramp_glow, g, 0.25);
            setNightEmissive(matByName.mat_ramp_glow, g, 1.45);
        }
    });

    // 1. Primary Massing: Continuous 8.000m Ramp Deck & Side Shoulders (bevel 0.010 -> exact z in [-4.000, +4.000])
    const bevelMain = 0.010;
    const uMin = -L.halfSnap + bevelMain;
    const uMax = L.halfSnap - bevelMain;
    const yEntryTop = L.deckH - bevelMain;
    const yPeakTop = L.deckH + L.rampH - bevelMain;
    const yUndersidePeak = Math.max(0.38, yPeakTop - L.deckThick);

    const deckPts = [
        [uMin, bevelMain],
        [-0.25, bevelMain],
        [0.18, 0.34],
        [uMax, yUndersidePeak],
        [uMax, yPeakTop],
        [L.slopeStartZ, yEntryTop],
        [uMin, yEntryTop]
    ];
    const deckGeo = makeBeveledExtrude(deckPts, L.roadW, bevelMain, {
        axis: 'x', bevelSegments: 2, creaseDeg: 36
    });
    const rampDeck = markNamedPart(makeMesh('ramp_deck_asphalt', deckGeo, matAsphalt));
    animGroup.add(rampDeck);

    // Flush horizontal entry threshold pad for checkered launch-zone decal
    const entryPad = markNamedPart(makeMesh(
        'ramp_entry_pad',
        makeRoundedBox(L.roadW - 0.56, 0.014, 0.72, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matAsphalt
    ));
    entryPad.position.set(0, L.deckH + 0.004, -3.56);
    animGroup.add(entryPad);
    mountSurfaceDecal('ramp_entry_checker_decal', entryPad, matEntryDecal, [L.roadW - 0.70, 0.58], {
        face: '+y', surfaceOffset: 0.0045
    });

    // Left & Right Concrete Shoulders (offset from asphalt X by 0.01m to avoid coplanar overlap)
    const shoulderLift = 0.055;
    const shoulderPts = [
        [uMin, bevelMain],
        [-0.25, bevelMain],
        [0.18, 0.36],
        [uMax, yUndersidePeak + 0.02],
        [uMax, yPeakTop + shoulderLift],
        [L.slopeStartZ, yEntryTop + shoulderLift],
        [uMin, yEntryTop + shoulderLift]
    ];
    const shoulderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shoulderPts, L.shoulderW, bevelMain, {
        axis: 'x', bevelSegments: 2, creaseDeg: 36
    }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shoulder = markNamedPart(makeMesh(`ramp_shoulder_${tag}`, shoulderGeo, matConcrete));
        shoulder.position.set(sgn * L.shoulderCenterX, 0, 0);
        animGroup.add(shoulder);
    }
    shoulderGeo.dispose();

    // 2. Rear Structural Piers, Cross-Beam, Recessed Technical Bay & Steel Truss X-Bracing
    const pierTopY = evalRampY(L.pierZ) - L.deckThick + 0.08;
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, pierTopY, L.pierD, 0.025, 2, 2.5));
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.16, 0.14, L.pierD + 0.16, 0.020, 2, 2.5));
    const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06, Math.min(0.62, pierTopY * 0.56), 1.32, 0.010, 1, 2.5));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * 2.86;
        const pier = markNamedPart(makeMesh(`ramp_rear_pier_${tag}`, pierGeo, matConcrete));
        pier.position.set(px, pierTopY * 0.5, L.pierZ);
        animGroup.add(pier);

        const plinth = makeMesh(`ramp_pier_plinth_${tag}`, plinthGeo, matDarkSteel);
        plinth.position.set(px, 0.07, L.pierZ);
        animGroup.add(plinth);

        // Side fascia sponsor board mounted cleanly onto outer pier face (exists in all presets)
        const fascia = markNamedPart(makeMesh(`ramp_pier_fascia_${tag}`, fasciaGeo, matDarkSteel));
        fascia.position.set(sgn * (2.86 + L.pierW * 0.5 + 0.02), Math.max(0.42, pierTopY * 0.54), L.pierZ - 0.12);
        animGroup.add(fascia);
        mountSurfaceDecal(`ramp_pier_sign_${tag}`, fascia, matSignDecal, [1.20, Math.min(0.52, pierTopY * 0.46)], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045
        });

        // Diagonal steel truss struts under the ramp deck
        const midBase = [sgn * 2.42, 0.24, -0.05];
        const rearTop = [sgn * 2.48, pierTopY - 0.06, L.pierZ - 0.20];
        const midTop = [sgn * 2.42, evalRampY(0.75) - L.deckThick + 0.06, 0.75];
        const rearBot = [sgn * 2.48, 0.20, L.pierZ - 0.20];

        animGroup.add(makeStrutBetween(`ramp_truss_diag_a_${tag}`, midBase, rearTop, 0.055, matSteel, { embed: 0.04, radialSeg: 8 }));
        animGroup.add(makeStrutBetween(`ramp_truss_diag_b_${tag}`, midTop, rearBot, 0.050, matSteel, { embed: 0.04, radialSeg: 8 }));
        animGroup.add(makeStrutBetween(`ramp_truss_lower_chord_${tag}`, midBase, rearBot, 0.048, matDarkSteel, { embed: 0.04, radialSeg: 8 }));
    }
    pierGeo.dispose(); plinthGeo.dispose(); fasciaGeo.dispose();

    // Rear concrete cross-wall + recessed technical maintenance bay facing +Z (back_34 hero detail)
    const wallH = Math.max(0.56, pierTopY - 0.04);
    const crossWall = markNamedPart(makeMesh(
        'ramp_rear_crosswall',
        bakeConvexEdgeHighlight(makeRoundedBox(4.84, wallH, 0.32, 0.020, 2, 2.5)),
        matConcrete
    ));
    crossWall.position.set(0, wallH * 0.5, L.pierZ);
    animGroup.add(crossWall);

    const bayH = Math.min(0.54, wallH - 0.16);
    const serviceBay = markNamedPart(makeMesh(
        'ramp_rear_service_bay',
        makeRecessedPanel(1.36, bayH, 0.08, 0.06, 0.055, 0.008, { upAxis: '+z' }),
        matDarkSteel
    ));
    serviceBay.position.set(0, wallH * 0.48, L.pierZ + 0.18);
    animGroup.add(serviceBay);

    const rearBeacon = makeMesh(
        'ramp_rear_status_bar',
        makeRoundedBox(0.96, 0.045, 0.04, 0.008, 1, 2.6),
        matGlow,
        false
    );
    rearBeacon.position.set(0, wallH * 0.48 + bayH * 0.26, L.pierZ + 0.21);
    animGroup.add(rearBeacon);

    // 3. Motorsport Surface Details: Alternating Apex Kerbs, Raised Boost Chevrons & Launch Lip Plate
    const kerbCount = 12;
    const kerbSegLen = (L.slopeHyp - 0.14) / kerbCount;
    const kerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.056, kerbSegLen - 0.025, 0.012, 1, 2.4));
    const entryKerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.056, 0.72, 0.012, 1, 2.4));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const kx = sgn * (L.roadW * 0.5 - 0.16);
        const ek = makeMesh(`ramp_entry_kerb_${tag}`, entryKerbGeo, matKerbA);
        ek.position.set(kx, L.deckH + 0.013, -3.56);
        animGroup.add(ek);

        for (let i = 0; i < kerbCount; i++) {
            const frac = (i + 0.5) / kerbCount;
            const kz = L.slopeStartZ + 0.07 + frac * (L.slopeLen - 0.14);
            const ky = evalRampY(kz);
            const kerb = makeMesh(`ramp_kerb_${tag}_${i + 1}`, kerbGeo, i % 2 === 0 ? matKerbB : matKerbA);
            kerb.position.set(kx, ky + 0.013, kz);
            kerb.rotation.x = -L.rampAngle;
            animGroup.add(kerb);
        }
    }
    kerbGeo.dispose(); entryKerbGeo.dispose();

    // Raised solid V-shaped boost chevrons (>= 0.018m proud, no polygonOffset)
    const chevOuterPts = [
        [-1.35, -0.34], [0.0, 0.36], [1.35, -0.34],
        [1.12, -0.56], [0.0, 0.04], [-1.12, -0.56]
    ];
    const chevCorePts = [
        [-1.12, -0.36], [0.0, 0.22], [1.12, -0.36],
        [0.98, -0.48], [0.0, 0.09], [-0.98, -0.48]
    ];
    const chevFrameGeo = makeBeveledExtrude(chevOuterPts, 0.022, 0.004, { axis: 'y', bevelSegments: 1, creaseDeg: 35 });
    const chevCoreGeo = makeBeveledExtrude(chevCorePts, 0.026, 0.003, { axis: 'y', bevelSegments: 1, creaseDeg: 35 });

    for (let i = 0; i < L.chevronCount; i++) {
        const frac = (i + 0.65) / (L.chevronCount + 0.45);
        const cz = L.slopeStartZ + 0.45 + frac * (L.slopeLen - 1.15);
        const cy = evalRampY(cz);

        const cFrame = makeMesh(`ramp_chevron_frame_${i + 1}`, chevFrameGeo, matStripe);
        cFrame.position.set(0, cy + 0.008, cz);
        cFrame.rotation.x = -L.rampAngle;
        animGroup.add(cFrame);

        const cCore = makeMesh(`ramp_chevron_glow_${i + 1}`, chevCoreGeo, matGlow, false);
        cCore.position.set(0, cy + 0.012, cz);
        cCore.rotation.x = -L.rampAngle;
        animGroup.add(cCore);
    }
    chevFrameGeo.dispose(); chevCoreGeo.dispose();

    // Brushed Steel Launch Lip Plate & Bolts at +Z Takeoff
    const lipPlate = markNamedPart(makeMesh(
        'ramp_launch_lip_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.68, 0.032, 0.30, 0.006, 1, 2.6)),
        matSteel
    ));
    lipPlate.position.set(0, evalRampY(3.78) + 0.004, 3.78);
    lipPlate.rotation.x = -L.rampAngle;
    animGroup.add(lipPlate);

    const boltGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.026, 6);
    for (let b = -3; b <= 3; b++) {
        const bolt = makeMesh(`ramp_lip_bolt_${b + 4}`, boltGeo, matDarkSteel, false);
        bolt.position.set(b * 0.72, evalRampY(3.78) + 0.022, 3.78);
        bolt.rotation.x = -L.rampAngle;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // Recessed trackside storm drains on the flat entry shoulders
    const drainGeo = makeRecessedPanel(0.42, 0.05, 0.56, 0.045, 0.036, 0.006, { upAxis: '+y' });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const drain = markNamedPart(makeMesh(`ramp_entry_drain_${tag}`, drainGeo, matSteel));
        drain.position.set(sgn * (L.shoulderCenterX - 0.14), L.deckH + shoulderLift - 0.016, -3.56);
        animGroup.add(drain);
    }
    drainGeo.dispose();

    // 4. Structure Toggle: Motorsport Side Guardrails, Tire Barrier Stacks & Launch Corner Light Pylons
    if (hasSideBarriers) {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.68, 0.10, 0.012, 1, 2.5));
        const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.24, L.slopeHyp - 0.12, 0.014, 1, 2.5));
        const entryBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.24, 0.84, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
        const tireGeo = new THREE.TorusGeometry(L.rTire, L.rTireTube, lodSeg(7, 6), lodSeg(10, 8));
        tireGeo.rotateX(Math.PI * 0.5);
        const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.92, 0.18, 0.022, 2, 2.5));
        const beaconGeo = makeRoundedBox(L.rBeacon * 2.1, 0.14, L.rBeacon * 2.1, 0.018, 1, 2.4);

        const slopeMidZ = (L.slopeStartZ + L.slopeEndZ) * 0.5;
        const slopeMidY = evalRampY(slopeMidZ) + shoulderLift;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const gx = sgn * (L.shoulderCenterX + 0.16);

            // Guardrail stanchion posts embedded >= 0.04m into concrete shoulder
            for (const pz of [-3.55, -1.60, 0.80, 3.15]) {
                const py = evalRampY(pz) + shoulderLift;
                const post = makeMesh(`barrier_post_${tag}_${Math.round((pz + 4) * 10)}`, postGeo, matDarkSteel);
                post.position.set(gx + sgn * 0.05, py + 0.30, pz);
                animGroup.add(post);
            }

            // Sloped Armco guardrail beam + flush entry rail
            const slopeBeam = markNamedPart(makeMesh(`barrier_beam_${tag}`, beamGeo, matSteel));
            slopeBeam.position.set(gx - sgn * 0.03, slopeMidY + 0.46, slopeMidZ);
            slopeBeam.rotation.x = -L.rampAngle;
            animGroup.add(slopeBeam);

            const entryBeam = makeMesh(`barrier_entry_beam_${tag}`, entryBeamGeo, matSteel);
            entryBeam.position.set(gx - sgn * 0.03, L.deckH + shoulderLift + 0.46, -3.58);
            animGroup.add(entryBeam);

            // Lean low-poly tire barrier stacks at entry shoulders (3 stacked tires per side)
            for (let t = 0; t < 3; t++) {
                const tire = makeMesh(`tire_barrier_${tag}_${t + 1}`, tireGeo, t === 1 ? matKerbA : matRubber);
                tire.position.set(sgn * (L.shoulderCenterX + 0.24), L.deckH + shoulderLift + L.rTireTube * 0.85 + t * (L.rTireTube * 1.82), -3.52);
                animGroup.add(tire);
            }

            // Launch-lip corner light pylons with localized emissive beacons
            const pylonY = evalRampY(3.68) + shoulderLift;
            const pylon = markNamedPart(makeMesh(`launch_pylon_${tag}`, pylonGeo, matDarkSteel));
            pylon.position.set(sgn * (L.shoulderCenterX + 0.18), pylonY + 0.42, 3.68);
            animGroup.add(pylon);

            const beacon = makeMesh(`launch_beacon_${tag}`, beaconGeo, matGlow, false);
            beacon.position.set(sgn * (L.shoulderCenterX + 0.18), pylonY + 0.94, 3.68);
            animGroup.add(beacon);
        }
        postGeo.dispose(); beamGeo.dispose(); entryBeamGeo.dispose();
        tireGeo.dispose(); pylonGeo.dispose(); beaconGeo.dispose();
    }

    // 5. Modular Track Ports & Analytical OBB Physics Colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH + L.rampH, L.halfSnap], [-L.rampAngle, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_ramp_entry', type: 'box', parentNode: animGroup,
        center: [0, L.deckH * 0.5, -3.55], halfExtents: [3.95, L.deckH * 0.5, 0.45], layer: 'terrain'
    });
    addCollider({
        name: 'col_ramp_slope_deck', type: 'box', parentNode: animGroup,
        center: [0, evalRampY(0.45) - L.deckThick * 0.5, 0.45],
        rot: [-L.rampAngle, 0, 0],
        halfExtents: [3.95, L.deckThick * 0.5, L.slopeHyp * 0.5], layer: 'terrain'
    });
    addCollider({
        name: 'col_ramp_rear_piers', type: 'box', parentNode: animGroup,
        center: [0, pierTopY * 0.5, L.pierZ],
        halfExtents: [3.35, pierTopY * 0.5, L.pierD * 0.5], layer: 'architecture'
    });
    if (hasSideBarriers) {
        const slopeMidZ = (L.slopeStartZ + L.slopeEndZ) * 0.5;
        const slopeMidY = evalRampY(slopeMidZ) + shoulderLift + 0.34;
        for (const sgn of [-1, 1]) {
            addCollider({
                name: `col_barrier_${sgn > 0 ? 'l' : 'r'}`, type: 'box', parentNode: animGroup,
                center: [sgn * (L.shoulderCenterX + 0.14), slopeMidY, slopeMidZ],
                rot: [-L.rampAngle, 0, 0],
                halfExtents: [0.16, 0.34, L.slopeHyp * 0.5], layer: 'architecture'
            });
        }
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}