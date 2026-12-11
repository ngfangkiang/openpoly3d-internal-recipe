// Asset: deep_sea_diver | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Deep Sea Diver (Mark V Brass Diving Suit + Twin Oxygen Tanks + Articulated Pauldrons)
// Rig: biped_humanoid (lite_11 / standard_15 safe) | 4-View Polish | 6-Channel Facial Morphs

export const meta = {
    id: 'deep_sea_diver',
    name: 'Deep Sea Diver',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'diver', 'underwater', 'deep_sea', 'steampunk', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_brass', options: ['classic_brass', 'abyssal_cobalt', 'salvage_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.94, max: 1.24, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'diving_helm', options: ['diving_helm', 'open_face', 'unhelmeted'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Mark V', values: { colorway: 'classic_brass', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'diving_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Deck Diver', values: { colorway: 'salvage_orange', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'unhelmeted', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Abyssal Juggernaut', values: { colorway: 'classic_brass', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'diving_helm', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Trench Beacon', values: { colorway: 'abyssal_cobalt', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 3, headgearStyle: 'diving_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Face Explorer', values: { colorway: 'abyssal_cobalt', accentColor: '#FF9E2C', buildWidth: 1.00, pauldronsTier: 1, headgearStyle: 'open_face', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['brass_harpoon_gun', 'sunken_treasure_chest', 'giant_abyssal_angler', 'coral_reef_outcrop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_brass', 'abyssal_cobalt', 'salvage_orange'], 'classic_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.24, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['diving_helm', 'open_face', 'unhelmeted'], 'diving_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        classic_brass: { suit: '#D8CDB8', rubber: '#4E3828', brass: '#D4A24C', iron: '#3A414A', skin: '#F4C6A8', hair: '#3B2820', glass: '#8FD3F4', glow: '#FF9E2C' },
        abyssal_cobalt: { suit: '#345E8A', rubber: '#262E3B', brass: '#B8C4D0', iron: '#2F3640', skin: '#ECC0A4', hair: '#262A34', glass: '#90E0F8', glow: '#00E5FF' },
        salvage_orange: { suit: '#D46A32', rubber: '#333842', brass: '#CFA049', iron: '#3A404A', skin: '#F4C6A8', hair: '#472D1E', glass: '#9BE0F8', glow: '#FF9E2C' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.classic_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.052 * S,
        rTank: 0.068 * S,
        tankH: 0.34 * S,
        tankSpreadX: 0.084 * S,
        rGauge: 0.036 * S
    });

    const matSuit = makeMat('mat_diver_suit', 'cloth_accent', { color: pal.suit, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matRubber = makeMat('mat_diver_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.72, metalness: 0.04, microKind: 'rubber' });
    const matBrass = makeMat('mat_diver_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matIron = makeMat('mat_diver_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.82 });
    const matSkin = makeMat('mat_diver_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matHair = makeMat('mat_diver_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matBlush = makeMat('mat_diver_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matGlass = makeMat('mat_diver_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_diver_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('decal_pressure_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#F6EFE0';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = w * 0.05;
        ctx.stroke();
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, -Math.PI * 0.25, Math.PI * 0.22);
        ctx.stroke();
        for (let i = 0; i < 9; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.strokeStyle = '#232732';
            ctx.lineWidth = w * 0.024;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.62, cy + Math.sin(a) * r * 0.62);
            ctx.lineTo(cx + Math.cos(a) * r * 0.84, cy + Math.sin(a) * r * 0.84);
            ctx.stroke();
        }
        ctx.fillStyle = '#232732';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + r * 0.52, r * 0.9);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.52, cy - r * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.12, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.05,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_diver_suit) matByName.mat_diver_suit.color.set(p.suit);
        if (matByName.mat_diver_rubber) matByName.mat_diver_rubber.color.set(p.rubber);
        if (matByName.mat_diver_brass) matByName.mat_diver_brass.color.set(p.brass);
        if (matByName.mat_diver_iron) matByName.mat_diver_iron.color.set(p.iron);
        if (matByName.mat_diver_glass) matByName.mat_diver_glass.color.set(p.glass);
        if (matByName.mat_diver_glow) {
            matByName.mat_diver_glow.color.set(g);
            setDayEmissive(matByName.mat_diver_glow, g, 0.22);
            setNightEmissive(matByName.mat_diver_glow, g, 1.45);
        }
        if (matByName.decal_pressure_gauge) {
            setDayEmissive(matByName.decal_pressure_gauge, g, 0.05);
            setNightEmissive(matByName.decal_pressure_gauge, g, 0.65);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matRubber);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('diver_torso', torsoSpec.makeTorsoGeo(), matRubber));
    trunk.torsoPivot.add(torsoMesh);

    const suitShellGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('diver_canvas_suit', suitShellGeo, matSuit)));
    suitShellGeo.dispose();

    const corseletGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.62, L.torsoH * 0.96, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const corseletMesh = markNamedPart(makeMesh('brass_corselet', corseletGeo, matBrass));
    corseletMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(corseletMesh);
    corseletGeo.dispose();

    const collarRingGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.106 * S, 0.010 * S], [0.106 * S, 0.032 * S],
        [0.092 * S, 0.042 * S], [0.068 * S, 0.042 * S], [0, 0.042 * S]
    ], 20);
    const collarRing = markNamedPart(makeMesh('brass_neck_ring', collarRingGeo, matBrass));
    collarRing.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(collarRing);
    collarRingGeo.dispose();

    const rivetGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.016 * S, 8);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const rMesh = makeMesh(`corselet_rivet_${i}`, rivetGeo, matIron, false);
        rMesh.position.set(Math.sin(ang) * 0.096 * S, trunk.toUpperTorsoY(L.torsoH + 0.022 * S), Math.cos(ang) * 0.096 * S);
        trunk.upperTorsoHost.add(rMesh);
    }
    rivetGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('weight_belt', beltGeo, matRubber)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.056 * S, 0.026 * S, 0.009 * S, 2, 2.5), 0.10);
    const buckleMesh = makeMesh('belt_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const weightBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.064 * S, 0.028 * S, 0.008 * S, 2, 2.4), 0.08);
    for (const angDeg of [-135, -52, 52, 135]) {
        const angRad = angDeg * Math.PI / 180;
        const wPos = torsoSpec.evalOuterSurfaceAt(0.092 * S, angRad, 0.006 * S);
        const wMesh = makeMesh(`ballast_weight_${angDeg < 0 ? 'r' : 'l'}_${Math.abs(angDeg)}`, weightBlockGeo, matIron);
        wMesh.position.set(wPos[0], wPos[1], wPos[2]);
        wMesh.rotation.y = angRad;
        trunk.torsoPivot.add(wMesh);
    }
    weightBlockGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.45, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.78, 0.008 * S);
    const harnessStrapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('asymmetric_harness_strap', harnessStrapGeo, matRubber)));
    harnessStrapGeo.dispose();

    const gaugeAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.34, 0.012 * S);
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge * 1.06, 0.012 * S], [L.rGauge * 0.96, 0.024 * S], [0, 0.024 * S]
    ], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeMesh = markNamedPart(makeMesh('chest_pressure_gauge', gaugeBodyGeo, matBrass));
    gaugeMesh.position.set(gaugeAnchor[0], trunk.toUpperTorsoY(gaugeAnchor[1]), gaugeAnchor[2]);
    gaugeMesh.rotation.y = 0.32;
    trunk.upperTorsoHost.add(gaugeMesh);
    gaugeBodyGeo.dispose();

    mountSurfaceDecal('gauge_dial_decal', gaugeMesh, matGaugeDecal, [L.rGauge * 1.68, L.rGauge * 1.68], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
    });

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.075 * S, -1.32, 0.014 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.11 * S, 0.038 * S, 0.012 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('dive_knife_sheath', pouchGeo, matRubber));
    pouchMesh.position.set(pouchPos[0], pouchPos[1] - 0.02 * S, pouchPos[2]);
    pouchMesh.rotation.set(0.08, -1.32, 0.10);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const tankBackZ = -(L.torsoD * 0.5 + L.rTank + 0.024 * S);
    const tankBaseY = trunk.toUpperTorsoY(L.torsoH * 0.22);
    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank * 0.84, 0], [L.rTank, 0.028 * S],
        [L.rTank, L.tankH * 0.80], [L.rTank * 0.86, L.tankH * 0.92],
        [L.rTank * 0.42, L.tankH], [0, L.tankH]
    ], 16);
    const tankBandGeo = makeLatheProfile([
        [0, 0], [L.rTank * 1.07, 0], [L.rTank * 1.07, 0.022 * S], [0, 0.022 * S]
    ], 16);
    const tankValveGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.044 * S], [0.030 * S, 0.052 * S], [0, 0.052 * S]
    ], 12);

    for (const [idx, side] of ['l', 'r'].entries()) {
        const sgn = idx === 0 ? 1 : -1;
        const tankMesh = markNamedPart(makeMesh(`oxygen_tank_${side}`, tankGeo, matBrass));
        tankMesh.position.set(sgn * L.tankSpreadX, tankBaseY, tankBackZ);
        trunk.upperTorsoHost.add(tankMesh);

        for (const bandFrac of [0.24, 0.66]) {
            const band = makeMesh(`tank_band_${side}_${Math.round(bandFrac * 100)}`, tankBandGeo, matIron, false);
            band.position.set(sgn * L.tankSpreadX, tankBaseY + L.tankH * bandFrac, tankBackZ);
            trunk.upperTorsoHost.add(band);
        }
        const valve = makeMesh(`tank_valve_${side}`, tankValveGeo, matIron, false);
        valve.position.set(sgn * L.tankSpreadX, tankBaseY + L.tankH - 0.008 * S, tankBackZ);
        trunk.upperTorsoHost.add(valve);
    }
    tankGeo.dispose();
    tankBandGeo.dispose();
    tankValveGeo.dispose();

    const backplateGeo = makeRoundedBox(L.tankSpreadX * 2 + L.rTank * 1.4, L.tankH * 0.72, 0.036 * S, 0.012 * S, 2, 2.4);
    const backplate = markNamedPart(makeMesh('tank_harness_plate', backplateGeo, matIron));
    backplate.position.set(0, tankBaseY + L.tankH * 0.45, tankBackZ + L.rTank * 0.82);
    trunk.upperTorsoHost.add(backplate);
    backplateGeo.dispose();

    const manifoldGeo = makeRoundedBox(L.tankSpreadX * 2 + 0.03 * S, 0.032 * S, 0.036 * S, 0.010 * S, 2, 2.4);
    const manifold = makeMesh('tank_manifold_bridge', manifoldGeo, matBrass);
    manifold.position.set(0, tankBaseY + L.tankH + 0.022 * S, tankBackZ);
    trunk.upperTorsoHost.add(manifold);
    manifoldGeo.dispose();

    const tankLedGeo = makeRoundedBox(0.034 * S, 0.020 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    const tankLed = makeMesh('tank_status_beacon', tankLedGeo, matGlow, false);
    tankLed.position.set(0, tankBaseY + L.tankH * 0.80, tankBackZ - L.rTank * 0.76);
    trunk.upperTorsoHost.add(tankLed);
    tankLedGeo.dispose();

    const hoseGeo = makeTaperedTube([
        [L.tankSpreadX * 0.5, tankBaseY + L.tankH + 0.024 * S, tankBackZ],
        [L.tankSpreadX * 1.15, tankBaseY + L.tankH + 0.08 * S, tankBackZ + 0.06 * S],
        [0.095 * S, trunk.toUpperTorsoY(L.torsoH + 0.03 * S), -0.055 * S],
        [0.070 * S, trunk.toUpperTorsoY(L.torsoH + 0.01 * S), -0.030 * S]
    ], [0.016 * S, 0.015 * S, 0.015 * S, 0.016 * S], 16, 10);
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('air_supply_hose', hoseGeo, matRubber)));
    hoseGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('diver_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: glowHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.032 * S, 0.016 * S, 0.008 * S, 0.005 * S, 2, 2.2);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    if (headgearStyle !== 'diving_helm') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
            underHelmet: headgearStyle === 'open_face', hasAhoge: headgearStyle === 'unhelmeted'
        });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);
    }

    if (headgearStyle === 'diving_helm') {
        const helmCfg = {
            style: 'diving_helm', expand: 1.18, crownExpand: 1.22, sideExpand: 1.18, backExpand: 1.18,
            faceOpenHalfWDeg: 50, faceTopElevDeg: 30, faceBotElevDeg: -26, wallThick: 0.018 * S
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('brass_diving_helmet', helmGeo, matBrass));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'eva_dome' });
        const visorMesh = markNamedPart(makeMesh('diving_helmet_visor', visorGeo, matGlass, false));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        const frontPt = evalVinylHeadPoint(L.headH, 0, 2, 0.058 * S);
        const rGrille = 0.105 * S;
        const grilleRingGeo = new THREE.TorusGeometry(rGrille, 0.012 * S, 10, 20);
        const grilleRing = markNamedPart(makeMesh('viewport_grille_ring', grilleRingGeo, matBrass));
        grilleRing.position.set(frontPt[0], L.headH * 0.46 + frontPt[1], frontPt[2]);
        trunk.headPivot.add(grilleRing);
        grilleRingGeo.dispose();

        const barHGeo = makeRoundedBox(rGrille * 1.92, 0.012 * S, 0.014 * S, 0.004 * S, 2, 2.2);
        const barH = makeMesh('viewport_grille_bar_h', barHGeo, matIron, false);
        barH.position.set(frontPt[0], L.headH * 0.46 + frontPt[1], frontPt[2] + 0.006 * S);
        trunk.headPivot.add(barH);
        barHGeo.dispose();

        const barVGeo = makeRoundedBox(0.012 * S, rGrille * 1.92, 0.014 * S, 0.004 * S, 2, 2.2);
        const barV = makeMesh('viewport_grille_bar_v', barVGeo, matIron, false);
        barV.position.set(frontPt[0], L.headH * 0.46 + frontPt[1], frontPt[2] + 0.006 * S);
        trunk.headPivot.add(barV);
        barVGeo.dispose();

        const rPort = 0.048 * S;
        const portRimGeo = new THREE.TorusGeometry(rPort, 0.010 * S, 8, 16);
        const portLensGeo = makeLatheProfile([[0, 0], [rPort * 0.88, 0], [rPort * 0.84, 0.014 * S], [0, 0.016 * S]], 14);
        for (const sgn of [-1, 1]) {
            const pPt = evalVinylHeadPoint(L.headH, sgn * 88, 4, 0.036 * S);
            const rim = makeMesh(`side_porthole_rim_${sgn > 0 ? 'l' : 'r'}`, portRimGeo, matBrass, false);
            rim.position.set(pPt[0], L.headH * 0.46 + pPt[1], pPt[2]);
            rim.rotation.y = Math.PI * 0.5;
            trunk.headPivot.add(rim);

            const lens = makeMesh(`side_porthole_glass_${sgn > 0 ? 'l' : 'r'}`, portLensGeo, matGlass, false);
            lens.position.set(pPt[0], L.headH * 0.46 + pPt[1], pPt[2]);
            lens.rotation.z = -sgn * Math.PI * 0.5;
            trunk.headPivot.add(lens);
        }
        portRimGeo.dispose();
        portLensGeo.dispose();

        const crownPt = evalVinylHeadPoint(L.headH, 0, 88, 0.036 * S);
        const crownValveGeo = makeLatheProfile([
            [0, 0], [0.046 * S, 0], [0.042 * S, 0.022 * S], [0.022 * S, 0.034 * S],
            [0.036 * S, 0.046 * S], [0.036 * S, 0.056 * S], [0, 0.058 * S]
        ], 14);
        const crownValve = markNamedPart(makeMesh('helmet_exhaust_valve', crownValveGeo, matIron));
        crownValve.position.set(crownPt[0], L.headH * 0.46 + crownPt[1], crownPt[2]);
        trunk.headPivot.add(crownValve);
        crownValveGeo.dispose();

        const lampPt = evalVinylHeadPoint(L.headH, 44, 42, 0.042 * S);
        const lampHousingGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.034 * S, 0.042 * S], [0.038 * S, 0.054 * S], [0, 0.054 * S]
        ], 14);
        lampHousingGeo.rotateX(Math.PI * 0.5);
        const lampHousing = markNamedPart(makeMesh('helmet_side_headlamp', lampHousingGeo, matBrass));
        lampHousing.position.set(lampPt[0], L.headH * 0.46 + lampPt[1], lampPt[2]);
        lampHousing.rotation.set(-0.12, 0.20, 0);
        trunk.headPivot.add(lampHousing);
        lampHousingGeo.dispose();

        const lampLensGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.024 * S, 0.012 * S], [0, 0.014 * S]], 12);
        lampLensGeo.rotateX(Math.PI * 0.5);
        const lampLens = makeMesh('headlamp_glow_lens', lampLensGeo, matGlow, false);
        lampLens.position.set(0, 0, 0.048 * S);
        lampHousing.add(lampLens);
        lampLensGeo.dispose();
    } else if (headgearStyle === 'open_face') {
        const openHelmCfg = {
            style: 'open_face', expand: 1.14, crownExpand: 1.16, sideExpand: 1.14, backExpand: 1.14,
            faceOpenHalfWDeg: 62, faceTopElevDeg: 36, faceBotElevDeg: -34, wallThick: 0.016 * S
        };
        const openHelmGeo = makeHelmetShell(L.headH, openHelmCfg);
        const openHelm = markNamedPart(makeMesh('open_diving_helmet', openHelmGeo, matBrass));
        openHelm.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(openHelm);
        openHelmGeo.dispose();

        const lampPt = evalVinylHeadPoint(L.headH, 48, 44, 0.036 * S);
        const lampGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.032 * S, 0.046 * S], [0, 0.046 * S]
        ], 12);
        lampGeo.rotateX(Math.PI * 0.5);
        const lampMesh = markNamedPart(makeMesh('open_helm_lamp', lampGeo, matBrass));
        lampMesh.position.set(lampPt[0], L.headH * 0.46 + lampPt[1], lampPt[2]);
        trunk.headPivot.add(lampMesh);
        lampGeo.dispose();

        const lensGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.020 * S, 0.010 * S], [0, 0.012 * S]], 10);
        lensGeo.rotateX(Math.PI * 0.5);
        const lensMesh = makeMesh('open_helm_lamp_glow', lensGeo, matGlow, false);
        lensMesh.position.set(0, 0, 0.042 * S);
        lampMesh.add(lensMesh);
        lensGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.045 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 21, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(makeMesh(`wrist_cuff_${side}`, cuffGeo, matBrass));
        cuffGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matRubber, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
                }
            );
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }),
                0.12
            );
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matBrass));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const lameGeo = bakeConvexEdgeHighlight(
                    makeCurvedPatch(pW * 0.88, 0.088 * S, 0.018 * S, 2.6 / Math.max(0.05, pW), 1.2 / Math.max(0.05, 0.088 * S), { oval: 0.76 }),
                    0.10
                );
                const lameMesh = makeMesh(`pauldron_lame_${side}`, lameGeo, matIron);
                lameMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.62);
                lameMesh.position.set(sgn * (pW * 0.54), -0.026 * S, 0);
                pPivot.add(lameMesh);
                lameGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.072 * S, rJoint: 0.060 * S, rEnd: 0.052 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneePadGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.02, yEndFrac: 0.30, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`knee_guard_${side}`, kneePadGeo, matRubber));
        kneePadGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matRubber, sole: matIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.18 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), tankBackZ - L.rTank - 0.01 * S], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-L.hipSpreadX - 0.095 * S, 0.04 * S, 0.02 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['tool', 'weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.095 * S, 0.05 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_diver_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}