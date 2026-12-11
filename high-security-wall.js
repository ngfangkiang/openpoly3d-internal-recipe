// Asset: high_security_wall | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// Modular 2.0m fortified concrete perimeter wall with 3-tier dado-shaft-coping, recessed blast bays,
// selectable top security crown (razor coil / electric fence / anti-climb roller), and optional CCTV + alert beacon.

export const meta = {
    id: 'high_security_wall',
    name: 'High Security Wall',
    pack: 'prison_escape',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'perimeter_barrier'],
    sceneTags: ['prison', 'security', 'wall', 'modular', 'fortified', 'concrete', 'barrier', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fortress_concrete', options: ['fortress_concrete', 'tactical_slate', 'desert_compound'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.6, step: 0.2 },
        topSecurityStyle: { type: 'select', group: 'structure', default: 'razor_coil', options: ['razor_coil', 'electric_wires', 'flat_cap'] },
        hasCameraAndBeacon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Fortress Razor Wall',
            values: { colorway: 'fortress_concrete', accentColor: '', wallHeight: 3.0, topSecurityStyle: 'razor_coil', hasCameraAndBeacon: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Anti-Climb Wall',
            values: { colorway: 'fortress_concrete', accentColor: '', wallHeight: 2.6, topSecurityStyle: 'flat_cap', hasCameraAndBeacon: false, nightMode: false }
        },
        grand_max: {
            label: 'Max Security Fortress',
            values: { colorway: 'tactical_slate', accentColor: '', wallHeight: 3.6, topSecurityStyle: 'razor_coil', hasCameraAndBeacon: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Alert Electric',
            values: { colorway: 'tactical_slate', accentColor: '#FF3B30', wallHeight: 3.2, topSecurityStyle: 'electric_wires', hasCameraAndBeacon: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Desert Compound Fence',
            values: { colorway: 'desert_compound', accentColor: '#FF9E2C', wallHeight: 3.0, topSecurityStyle: 'electric_wires', hasCameraAndBeacon: false, nightMode: false }
        }
    },
    relatedAssets: ['security_guard_tower', 'prison_blast_gate', 'barbed_wire_barricade', 'perimeter_floodlight_pole'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fortress_concrete', 'tactical_slate', 'desert_compound'], 'fortress_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.6, 3.0);
    const topSecurityStyle = pick(options.topSecurityStyle, ['razor_coil', 'electric_wires', 'flat_cap'], 'razor_coil');
    const hasCameraAndBeacon = options.hasCameraAndBeacon !== undefined ? Boolean(options.hasCameraAndBeacon) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topSecurityStyle, hasCameraAndBeacon, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        fortress_concrete: {
            concrete: '#828890',
            concreteDark: '#5B616A',
            steel: '#3E4650',
            galvSteel: '#A8B2BC',
            hazard: '#E5A924',
            insulator: '#B85D3B',
            beacon: '#FF3B30'
        },
        tactical_slate: {
            concrete: '#5E6672',
            concreteDark: '#3F4650',
            steel: '#2C323A',
            galvSteel: '#98A4B0',
            hazard: '#E59D24',
            insulator: '#7C8A98',
            beacon: '#FF3B30'
        },
        desert_compound: {
            concrete: '#B6A284',
            concreteDark: '#87765E',
            steel: '#4A463F',
            galvSteel: '#B5AEA2',
            hazard: '#D98A2B',
            insulator: '#9E5A3C',
            beacon: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.fortress_concrete;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        dadoD: 0.44,
        capH: 0.20,
        capD: 0.42,
        pilasterX: 0.74,
        pilasterW: 0.24,
        pilasterD: 0.44,
        bayW: 1.08,
        bayH: wallHeight - 0.88,
        bayD: 0.08,
        rConduit: 0.018,
        rCoilTube: 0.011,
        rCoilLoop: 0.21,
        rWire: 0.007,
        rRoller: 0.068,
        rLens: 0.036,
        stanchionH: 0.54
    });

    const matConcrete = makeMat('mat_sec_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matConcreteDark = makeMat('mat_sec_concrete_dark', 'stone_mineral', {
        color: pal.concreteDark,
        roughness: 0.84,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_sec_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.34,
        metalness: 0.56,
        hdrMetalness: 0.86,
        microTexture: true,
        microKind: 'metal'
    });
    const matGalv = makeMat('mat_sec_galv', 'metal_hardware', {
        color: pal.galvSteel,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matHazard = makeMat('mat_sec_hazard', 'secondary_trim', {
        color: pal.hazard,
        roughness: 0.48,
        metalness: 0.08
    });
    const matInsulator = makeMat('mat_sec_insulator', 'secondary_trim', {
        color: pal.insulator,
        roughness: 0.36,
        metalness: 0.06
    });
    const matLens = makeMat('mat_sec_lens', 'glass_clear', {
        color: '#182430',
        roughness: 0.10,
        metalness: 0.22
    });
    const matBeacon = makeMat('mat_sec_beacon', 'emissive_core', {
        color: beaconHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_sec_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = '#E5A924';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2228';
        const stripeW = 34;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, h);
            ctx.lineTo(sx + stripeW, h);
            ctx.lineTo(sx + stripeW + h, 0);
            ctx.lineTo(sx + h, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#2B3038';
        ctx.lineWidth = 8;
        ctx.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 512, height: 128, roughness: 0.52, metalness: 0.05, transparent: false });

    const matSignDecal = makeCanvasDecal('mat_sec_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#EAECEF';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#C83228';
        ctx.fillRect(10, 10, w - 20, 68);
        ctx.strokeStyle = '#20242A';
        ctx.lineWidth = 8;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RESTRICTED', w * 0.5, 46, w - 40);
        ctx.fillStyle = '#1C2026';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('HIGH SECURITY', w * 0.5, 118, w - 36);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('SECTOR 04 - KEEP CLEAR', w * 0.5, 162, w - 36);
        ctx.fillStyle = '#E5A924';
        ctx.fillRect(24, 194, w - 48, 36);
        ctx.fillStyle = '#1C2026';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('AUTHORIZED PERSONNEL ONLY', w * 0.5, 214, w - 60);
    }, { width: 384, height: 256, roughness: 0.42, metalness: 0.06, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fortress_concrete;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_sec_concrete) matByName.mat_sec_concrete.color.set(p.concrete);
        if (matByName.mat_sec_concrete_dark) matByName.mat_sec_concrete_dark.color.set(p.concreteDark);
        if (matByName.mat_sec_steel) matByName.mat_sec_steel.color.set(p.steel);
        if (matByName.mat_sec_galv) matByName.mat_sec_galv.color.set(p.galvSteel);
        if (matByName.mat_sec_hazard) matByName.mat_sec_hazard.color.set(p.hazard);
        if (matByName.mat_sec_insulator) matByName.mat_sec_insulator.color.set(p.insulator);
        if (matByName.mat_sec_beacon) {
            matByName.mat_sec_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_sec_beacon, bHex, 0.30);
            setNightEmissive(matByName.mat_sec_beacon, bHex, 1.55);
        }
    });

    // 1. Primary 3-Tier Seamless 2.0m Wall Core (flatAxes: ['x'] for zero V-groove seams)
    const dadoGeo = makeRoundedBox(L.wallW, L.dadoH, L.dadoD, 0.014, { segments: 2, smoothness: 2.6, flatAxes: ['x'] });
    const wallDado = markNamedPart(makeMesh('wall_base_dado', dadoGeo, matConcreteDark));
    wallDado.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(wallDado);
    dadoGeo.dispose();

    const shaftH = L.wallH - L.dadoH - L.capH;
    const shaftY = L.dadoH + shaftH * 0.5;
    const shaftGeo = makeRoundedBox(L.wallW, shaftH, L.wallD, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    const wallShaft = markNamedPart(makeMesh('wall_main_shaft', shaftGeo, matConcrete));
    wallShaft.position.set(0, shaftY, 0);
    animGroup.add(wallShaft);
    shaftGeo.dispose();

    const capGeo = makeRoundedBox(L.wallW, L.capH, L.capD, 0.014, { segments: 2, smoothness: 2.6, flatAxes: ['x'] });
    const wallCap = markNamedPart(makeMesh('wall_top_coping', capGeo, matConcreteDark));
    wallCap.position.set(0, L.wallH - L.capH * 0.5, 0);
    animGroup.add(wallCap);
    capGeo.dispose();

    // Top steel edge-guard rails (strictly inset |x| <= 0.992)
    const edgeGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.96, 0.036, 0.032, 0.006, 1, 2.5));
    for (const zSgn of [-1, 1]) {
        const tag = zSgn > 0 ? 'front' : 'back';
        const guard = makeMesh(`coping_edge_guard_${tag}`, edgeGuardGeo, matSteel);
        guard.position.set(0, L.wallH - 0.022, zSgn * (L.capD * 0.5 - 0.004));
        animGroup.add(guard);
    }
    edgeGuardGeo.dispose();

    // Base kickplates + hazard stripe decals (front + back)
    const kickGeo = makeRoundedBox(1.16, 0.18, 0.036, 0.008, 1, 2.5);
    for (const zSgn of [-1, 1]) {
        const tag = zSgn > 0 ? 'front' : 'back';
        const kick = makeMesh(`dado_kickplate_${tag}`, kickGeo, matSteel);
        kick.position.set(0, 0.22, zSgn * (L.dadoD * 0.5 + 0.010));
        animGroup.add(kick);
        mountSurfaceDecal(`decal_hazard_${tag}`, kick, matHazardDecal, [1.06, 0.13], {
            face: zSgn > 0 ? '+z' : '-z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
    }
    kickGeo.dispose();

    // 2. Reinforced Buttress Pilasters & Steel Clamping Bands (front + back, strictly inboard of x = ±0.92)
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, shaftH + 0.04, L.pilasterD, 0.014, 2, 2.5));
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.032, 0.072, L.pilasterD + 0.026, 0.008, 1, 2.6));
    const baseFootGeo = makeRoundedBox(L.pilasterW + 0.04, L.dadoH - 0.02, L.dadoD + 0.06, 0.012, 1, 2.5);

    for (const xSgn of [-1, 1]) {
        const xTag = xSgn > 0 ? 'l' : 'r';
        const px = xSgn * L.pilasterX;
        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${xTag}`, pilasterGeo, matConcreteDark));
        pilaster.position.set(px, shaftY, 0);
        animGroup.add(pilaster);

        const foot = makeMesh(`pilaster_foot_${xTag}`, baseFootGeo, matConcreteDark);
        foot.position.set(px, (L.dadoH - 0.02) * 0.5, 0);
        animGroup.add(foot);

        for (const [bi, frac] of [[1, 0.22], [2, 0.78]]) {
            const band = makeMesh(`pilaster_band_${xTag}_${bi}`, bandGeo, matSteel);
            band.position.set(px, L.dadoH + shaftH * frac, 0);
            animGroup.add(band);
        }
    }
    pilasterGeo.dispose();
    bandGeo.dispose();
    baseFootGeo.dispose();

    // 3. Recessed Blast Bays (Front + Back) with Steel Ribs & Warning Sign
    const frontBayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.068, 0.052, 0.010, { upAxis: '+z' });
    const frontBay = markNamedPart(makeMesh('wall_blast_bay_front', frontBayGeo, matConcreteDark));
    frontBay.position.set(0, shaftY, L.wallD * 0.5 + L.bayD * 0.5 - 0.014);
    animGroup.add(frontBay);
    frontBayGeo.dispose();

    const backBayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.068, 0.052, 0.010, { upAxis: '-z' });
    const backBay = markNamedPart(makeMesh('wall_blast_bay_back', backBayGeo, matConcreteDark));
    backBay.position.set(0, shaftY, -(L.wallD * 0.5 + L.bayD * 0.5 - 0.014));
    animGroup.add(backBay);
    backBayGeo.dispose();

    // Armored backing plate inside front bay for sign mounting + horizontal steel ribs
    const frontPlateGeo = makeRoundedBox(L.bayW - 0.18, 0.42, 0.022, 0.006, 1, 2.5);
    const frontPlate = makeMesh('bay_sign_plate_front', frontPlateGeo, matSteel);
    frontPlate.position.set(0, shaftY + L.bayH * 0.14, L.wallD * 0.5 + 0.024);
    animGroup.add(frontPlate);
    frontPlateGeo.dispose();

    mountSurfaceDecal('decal_restricted_sign', frontPlate, matSignDecal, [0.56, 0.36], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.16, 0.052, 0.032, 0.006, 1, 2.6));
    for (const [ri, yOff] of [[1, -0.26], [2, -0.08]]) {
        const fRib = makeMesh(`bay_rib_front_${ri}`, ribGeo, matSteel);
        fRib.position.set(0, shaftY + L.bayH * yOff, L.wallD * 0.5 + 0.028);
        animGroup.add(fRib);
    }
    for (const [ri, yOff] of [[1, -0.22], [2, 0.0], [3, 0.22]]) {
        const bRib = makeMesh(`bay_rib_back_${ri}`, ribGeo, matSteel);
        bRib.position.set(0, shaftY + L.bayH * yOff, -(L.wallD * 0.5 + 0.028));
        animGroup.add(bRib);
    }
    ribGeo.dispose();

    // Concrete tie-rod bolt plates (4 front, 4 back) for industrial brutalist detail
    const boltPlateGeo = makeRoundedBox(0.08, 0.08, 0.020, 0.006, 1, 2.5);
    const boltOffsets = [[-0.44, 0.36], [0.44, 0.36], [-0.44, -0.36], [0.44, -0.36]];
    for (let i = 0; i < boltOffsets.length; i++) {
        const bx = boltOffsets[i][0];
        const by = shaftY + L.bayH * boltOffsets[i][1];
        const bpF = makeMesh(`tie_bolt_front_${i + 1}`, boltPlateGeo, matSteel);
        bpF.position.set(bx, by, L.wallD * 0.5 + 0.062);
        animGroup.add(bpF);
        const bpB = makeMesh(`tie_bolt_back_${i + 1}`, boltPlateGeo, matSteel);
        bpB.position.set(bx, by, -(L.wallD * 0.5 + 0.062));
        animGroup.add(bpB);
    }
    boltPlateGeo.dispose();

    // 4. Vertical Armored Cable Conduits & Junction Boxes (Asymmetric Front + Back)
    const conduitFGeo = makeTaperedTube(
        [[0.58, L.dadoH - 0.02, L.wallD * 0.5 + 0.036], [0.58, L.wallH - L.capH + 0.04, L.wallD * 0.5 + 0.036]],
        L.rConduit,
        lodSeg(8, 4),
        lodSeg(8, 6)
    );
    const conduitF = markNamedPart(makeMesh('conduit_pipe_front', conduitFGeo, matGalv));
    animGroup.add(conduitF);
    conduitFGeo.dispose();

    const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.18, 0.072, 0.010, 1, 2.5));
    const jBoxF = markNamedPart(makeMesh('junction_box_front', jBoxGeo, matSteel));
    jBoxF.position.set(0.58, L.dadoH + 0.42, L.wallD * 0.5 + 0.044);
    animGroup.add(jBoxF);

    const clampGeo = makeRoundedBox(0.064, 0.028, 0.048, 0.005, 1, 2.5);
    for (const [ci, frac] of [[1, 0.48], [2, 0.80]]) {
        const cl = makeMesh(`conduit_clamp_front_${ci}`, clampGeo, matSteel);
        cl.position.set(0.58, L.dadoH + shaftH * frac, L.wallD * 0.5 + 0.032);
        animGroup.add(cl);
    }

    const conduitBGeo = makeTaperedTube(
        [[-0.58, L.dadoH - 0.02, -(L.wallD * 0.5 + 0.036)], [-0.58, L.wallH - L.capH + 0.04, -(L.wallD * 0.5 + 0.036)]],
        L.rConduit,
        lodSeg(8, 4),
        lodSeg(8, 6)
    );
    const conduitB = markNamedPart(makeMesh('conduit_pipe_back', conduitBGeo, matGalv));
    animGroup.add(conduitB);
    conduitBGeo.dispose();

    const jBoxB = makeMesh('junction_box_back', jBoxGeo, matSteel);
    jBoxB.position.set(-0.58, L.dadoH + shaftH * 0.52, -(L.wallD * 0.5 + 0.044));
    animGroup.add(jBoxB);
    jBoxGeo.dispose();
    clampGeo.dispose();

    // 5. Top Security Crown (Structure Knob: razor_coil | electric_wires | flat_cap)
    const stanchionXs = [-0.74, 0.0, 0.74];
    const basePlateGeo = makeRoundedBox(0.14, 0.026, 0.16, 0.006, 1, 2.5);

    if (topSecurityStyle === 'razor_coil') {
        for (let i = 0; i < stanchionXs.length; i++) {
            const sx = stanchionXs[i];
            const bp = makeMesh(`stanchion_base_${i + 1}`, basePlateGeo, matSteel);
            bp.position.set(sx, L.wallH + 0.006, 0);
            animGroup.add(bp);

            // Y-shaped outrigger arms leaning forward (+Z) and backward (-Z)
            const stemTopY = L.wallH + 0.16;
            makeStrutBetween(`stanchion_stem_${i + 1}`, [sx, L.wallH - 0.02, 0], [sx, stemTopY, 0], 0.022, matSteel, { parent: animGroup, radialSeg: 6 });
            makeStrutBetween(`stanchion_arm_f_${i + 1}`, [sx, stemTopY - 0.02, 0], [sx, L.wallH + L.stanchionH, 0.24], 0.017, matSteel, { parent: animGroup, radialSeg: 6 });
            makeStrutBetween(`stanchion_arm_b_${i + 1}`, [sx, stemTopY - 0.02, 0], [sx, L.wallH + L.stanchionH, -0.24], 0.017, matSteel, { parent: animGroup, radialSeg: 6 });
        }

        // Helical concertina razor wire coil strictly within x in [-0.96, +0.96]
        const coilPts = [];
        const coilTurns = 7;
        const coilSteps = lodSeg(56, 32);
        const coilCenterY = L.wallH + 0.34;
        for (let s = 0; s <= coilSteps; s++) {
            const u = s / coilSteps;
            const ang = u * Math.PI * 2 * coilTurns;
            const cx = -0.95 + u * 1.90;
            const cy = coilCenterY + Math.sin(ang) * L.rCoilLoop;
            const cz = Math.cos(ang) * L.rCoilLoop;
            coilPts.push([cx, cy, cz]);
        }
        const coilGeo = makeTaperedTube(coilPts, L.rCoilTube, coilSteps, lodSeg(6, 5));
        const coilMesh = markNamedPart(makeMesh('razor_wire_coil', coilGeo, matGalv));
        animGroup.add(coilMesh);
        coilGeo.dispose();

        // Top horizontal guide wires spanning [-0.97, +0.97]
        for (const zSgn of [-1, 1]) {
            const tag = zSgn > 0 ? 'front' : 'back';
            const wireGeo = makeTaperedTube(
                [[-0.97, L.wallH + L.stanchionH - 0.03, zSgn * 0.22], [0.97, L.wallH + L.stanchionH - 0.03, zSgn * 0.22]],
                L.rWire,
                6,
                5
            );
            animGroup.add(makeMesh(`razor_guide_wire_${tag}`, wireGeo, matGalv));
            wireGeo.dispose();
        }
    } else if (topSecurityStyle === 'electric_wires') {
        const insGeo = makeLatheProfile([
            [0, -0.022], [0.018, -0.022], [0.022, -0.010], [0.015, 0.0],
            [0.022, 0.010], [0.018, 0.022], [0, 0.022]
        ], lodSeg(10, 6));

        const wireLevels = [
            { y: L.wallH + 0.16, z: 0.06 },
            { y: L.wallH + 0.29, z: 0.13 },
            { y: L.wallH + 0.42, z: 0.20 },
            { y: L.wallH + 0.54, z: 0.26 }
        ];

        for (let i = 0; i < stanchionXs.length; i++) {
            const sx = stanchionXs[i];
            const bp = makeMesh(`elec_post_base_${i + 1}`, basePlateGeo, matSteel);
            bp.position.set(sx, L.wallH + 0.006, 0);
            animGroup.add(bp);

            makeStrutBetween(
                `elec_post_${i + 1}`,
                [sx, L.wallH - 0.02, 0],
                [sx, L.wallH + L.stanchionH + 0.04, 0.28],
                0.020,
                matSteel,
                { parent: animGroup, radialSeg: 6 }
            );
            // Back diagonal brace strut
            makeStrutBetween(
                `elec_brace_${i + 1}`,
                [sx, L.wallH - 0.01, -0.14],
                [sx, L.wallH + 0.28, 0.12],
                0.013,
                matSteel,
                { parent: animGroup, radialSeg: 6 }
            );

            for (let w = 0; w < wireLevels.length; w++) {
                const ins = makeMesh(`elec_insulator_${i + 1}_${w + 1}`, insGeo, matInsulator);
                ins.position.set(sx, wireLevels[w].y, wireLevels[w].z + 0.022);
                ins.rotation.x = Math.PI * 0.5;
                animGroup.add(ins);
            }
        }
        insGeo.dispose();

        for (let w = 0; w < wireLevels.length; w++) {
            const wireGeo = makeTaperedTube(
                [[-0.98, wireLevels[w].y, wireLevels[w].z + 0.036], [0.98, wireLevels[w].y, wireLevels[w].z + 0.036]],
                L.rWire,
                8,
                5
            );
            animGroup.add(makeMesh(`elec_conductor_${w + 1}`, wireGeo, matGalv));
            wireGeo.dispose();
        }
    } else {
        // flat_cap: Anti-climb rotating steel roller tube + heavy mounting cradles
        for (let i = 0; i < stanchionXs.length; i++) {
            const sx = stanchionXs[i];
            const bp = makeMesh(`roller_base_${i + 1}`, basePlateGeo, matSteel);
            bp.position.set(sx, L.wallH + 0.006, 0);
            animGroup.add(bp);

            const cradle = makeMesh(`roller_cradle_${i + 1}`, makeRoundedBox(0.06, 0.14, 0.14, 0.008, 1, 2.5), matSteel);
            cradle.position.set(sx, L.wallH + 0.072, 0);
            animGroup.add(cradle);
        }
        const rollerGeo = makeTaperedTube(
            [[-0.96, L.wallH + 0.12, 0], [0.96, L.wallH + 0.12, 0]],
            L.rRoller,
            8,
            lodSeg(12, 8)
        );
        const roller = markNamedPart(makeMesh('anti_climb_roller', rollerGeo, matGalv));
        animGroup.add(roller);
        rollerGeo.dispose();
    }
    basePlateGeo.dispose();

    // 6. Optional Security CCTV Camera & Alert Strobe Beacon (Hero Asymmetry)
    if (hasCameraAndBeacon) {
        // Right-side (local +X) CCTV cantilever mount + zeroed camera_pivot
        const camMountY = L.wallH - 0.10;
        const camBracket = markNamedPart(makeMesh('cctv_wall_bracket', makeRoundedBox(0.14, 0.18, 0.05, 0.008, 1, 2.5), matSteel));
        camBracket.position.set(0.58, camMountY, L.capD * 0.5 + 0.012);
        animGroup.add(camBracket);

        makeStrutBetween('cctv_arm', [0.58, camMountY, L.capD * 0.5 + 0.01], [0.58, camMountY + 0.08, L.capD * 0.5 + 0.28], 0.018, matSteel, { parent: animGroup, radialSeg: 6 });

        const camPivot = markNamedPart(mountPivotAtLocal('camera_pivot', animGroup, [0.58, camMountY + 0.08, L.capD * 0.5 + 0.28], {
            role: 'sensor_pan',
            kind: 'rigid_pivot',
            order: 'YXZ',
            axes: ['y'],
            limitsDeg: { y: [-60, 60] }
        }));
        const camOff = makeOffsetGroup(camPivot, 'camera_patrol_offset', { rot: [0.22, -0.28, 0] });

        const camBody = markNamedPart(makeMesh('cctv_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.10, 0.22, 0.016, 2, 2.4)), matGalv));
        camBody.position.set(0, 0, 0.04);
        camOff.add(camBody);

        const camHood = makeMesh('cctv_sun_hood', makeRoundedBox(0.136, 0.024, 0.26, 0.008, 1, 2.5), matSteel);
        camHood.position.set(0, 0.054, 0.058);
        camOff.add(camHood);

        const lensGeo = makeLatheProfile([
            [0, 0], [L.rLens, 0], [L.rLens, 0.032], [L.rLens * 0.78, 0.038], [0, 0.038]
        ], lodSeg(12, 8));
        const camLens = makeMesh('cctv_lens', lensGeo, matLens);
        camLens.rotation.x = Math.PI * 0.5;
        camLens.position.set(0, -0.004, 0.14);
        camOff.add(camLens);
        lensGeo.dispose();

        const recLed = makeMesh('cctv_rec_led', makeRoundedBox(0.018, 0.018, 0.018, 0.004, 1, 2.2), matBeacon, false);
        recLed.position.set(0.036, 0.024, 0.150);
        camOff.add(recLed);

        // Left-side (local -X) armored alert strobe beacon
        const bX = -0.58;
        const bY = L.wallH - 0.10;
        const bBracket = makeMesh('beacon_bracket', makeRoundedBox(0.12, 0.14, 0.048, 0.008, 1, 2.5), matSteel);
        bBracket.position.set(bX, bY, L.capD * 0.5 + 0.012);
        animGroup.add(bBracket);

        makeStrutBetween('beacon_arm', [bX, bY, L.capD * 0.5 + 0.01], [bX, bY + 0.02, L.capD * 0.5 + 0.16], 0.018, matSteel, { parent: animGroup, radialSeg: 6 });

        const beaconBaseGeo = makeLatheProfile([
            [0, 0], [0.052, 0], [0.054, 0.036], [0.044, 0.046], [0, 0.046]
        ], lodSeg(12, 8));
        const beaconBase = makeMesh('beacon_base', beaconBaseGeo, matHazard);
        beaconBase.position.set(bX, bY + 0.02, L.capD * 0.5 + 0.16);
        animGroup.add(beaconBase);
        beaconBaseGeo.dispose();

        const beaconDomeGeo = makeLatheProfile([
            [0, 0], [0.042, 0], [0.042, 0.068], [0.030, 0.094], [0, 0.104]
        ], lodSeg(12, 8));
        const beaconCore = markNamedPart(makeMesh('beacon_core', beaconDomeGeo, matBeacon, false));
        beaconCore.position.set(bX, bY + 0.062, L.capD * 0.5 + 0.16);
        animGroup.add(beaconCore);
        beaconDomeGeo.dispose();

        const beaconCap = makeMesh('beacon_top_cap', makeRoundedBox(0.088, 0.018, 0.088, 0.006, 1, 2.5), matSteel);
        beaconCap.position.set(bX, bY + 0.168, L.capD * 0.5 + 0.16);
        animGroup.add(beaconCap);
    }

    // 7. Modular 2m Sockets & Physics Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.wallH * 0.58, L.wallD * 0.5 + 0.06], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}