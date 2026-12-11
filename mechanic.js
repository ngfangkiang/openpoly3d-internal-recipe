// Asset: mechanic | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Workshop Mechanic with modular headgear, utility tool rig, and dorsal power pack.
export const meta = {
    id: 'mechanic',
    name: 'Workshop Mechanic',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'mechanic', 'workshop', 'garage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'garage_navy', options: ['garage_navy', 'pit_crew_red', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.90, max: 1.22, step: 0.06 },
        headgearStyle: { type: 'select', group: 'structure', default: 'cap_goggles', options: ['cap_goggles', 'welding_helm', 'bandana_only'] },
        toolRigTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Garage Navy', values: { colorway: 'garage_navy', accentColor: '', buildWidth: 1.06, headgearStyle: 'cap_goggles', toolRigTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Tech', values: { colorway: 'garage_navy', accentColor: '', buildWidth: 0.90, headgearStyle: 'bandana_only', toolRigTier: 1, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chief Welder', values: { colorway: 'hazard_amber', accentColor: '', buildWidth: 1.22, headgearStyle: 'welding_helm', toolRigTier: 3, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Shift Welder', values: { colorway: 'garage_navy', accentColor: '#00E5FF', buildWidth: 1.06, headgearStyle: 'welding_helm', toolRigTier: 3, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pit Crew Lead', values: { colorway: 'pit_crew_red', accentColor: '#FF9E2C', buildWidth: 1.00, headgearStyle: 'cap_goggles', toolRigTier: 1, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_ratchet_wrench', 'rolling_tool_chest', 'hydraulic_car_lift', 'garage_work_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal,
        makeHelmetShell, makeHelmetVisor, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['garage_navy', 'pit_crew_red', 'hazard_amber'], 'garage_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.22, 1.06);
    const headgearStyle = pick(options.headgearStyle, ['cap_goggles', 'welding_helm', 'bandana_only'], 'cap_goggles');
    const toolRigTier = clampInt(options.toolRigTier, 1, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, toolRigTier, nightMode, scale: S });

    const PALETTES = {
        garage_navy: { overall: '#2F5284', shirt: '#E8E2D5', leather: '#5A3A22', rag: '#C93B4B', steel: '#B8C4D0', brass: '#D4A24C', skin: '#F4C6A8', hair: '#3B2820', rubber: '#2E333B', glow: '#FF9E2C' },
        pit_crew_red: { overall: '#C93B4B', shirt: '#2E333B', leather: '#463122', rag: '#F4C430', steel: '#C2CCD6', brass: '#D8A84E', skin: '#F2C1A0', hair: '#262A34', rubber: '#252930', glow: '#00E5FF' },
        hazard_amber: { overall: '#D68928', shirt: '#343B46', leather: '#4A3423', rag: '#2F6FD6', steel: '#A8B5C2', brass: '#E2B652', skin: '#EAB996', hair: '#2E231D', rubber: '#272C33', glow: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.garage_navy;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.345 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S
    });

    const matSkin = makeMat('mat_mech_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_mech_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matOverall = makeMat('mat_mech_overall', 'cloth_accent', { color: pal.overall, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matShirt = makeMat('mat_mech_shirt', 'primary_surface', { color: pal.shirt, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matRag = makeMat('mat_mech_rag', 'cloth_accent', { color: pal.rag, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_mech_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matRubber = makeMat('mat_mech_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matSteel = makeMat('mat_mech_steel', 'metal_hardware', { color: pal.steel, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matBrass = makeMat('mat_mech_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_mech_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_mech_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.62, depthWrite: false });
    const matGlow = makeMat('mat_mech_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('mat_mech_patch', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = Math.max(6, w * 0.055);
        ctx.strokeRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
        ctx.fillStyle = '#2E333B';
        ctx.font = `bold ${Math.round(h * 0.36)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TECH 01', w * 0.5, h * 0.52, w * 0.76);
    }, { width: 256, height: 128, roughness: 0.78 });

    const matGaugeDecal = makeCanvasDecal('mat_mech_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2E333B';
        ctx.lineWidth = w * 0.04;
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 6 ? '#C93B4B' : '#2E333B';
            ctx.lineWidth = w * 0.025;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rad * 0.68, cy + Math.sin(ang) * rad * 0.68);
            ctx.lineTo(cx + Math.cos(ang) * rad * 0.88, cy + Math.sin(ang) * rad * 0.88);
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.56, cy - rad * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#2E333B';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22 });

    const matBadgeDecal = makeCanvasDecal('mat_mech_cap_badge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.45;
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2E333B';
        ctx.lineWidth = w * 0.05;
        ctx.stroke();
        ctx.fillStyle = '#2E333B';
        ctx.font = `bold ${Math.round(h * 0.44)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('M', cx, cy + h * 0.03, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.garage_navy;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mech_overall) matByName.mat_mech_overall.color.set(p.overall);
        if (matByName.mat_mech_shirt) matByName.mat_mech_shirt.color.set(p.shirt);
        if (matByName.mat_mech_leather) matByName.mat_mech_leather.color.set(p.leather);
        if (matByName.mat_mech_rag) matByName.mat_mech_rag.color.set(p.rag);
        if (matByName.mat_mech_steel) matByName.mat_mech_steel.color.set(p.steel);
        if (matByName.mat_mech_brass) matByName.mat_mech_brass.color.set(p.brass);
        if (matByName.mat_mech_glow) {
            matByName.mat_mech_glow.color.set(g);
            setDayEmissive(matByName.mat_mech_glow, g, 0.25);
            setNightEmissive(matByName.mat_mech_glow, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.205 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matOverall);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('mech_shirt_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const overallsGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.90, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 34, lapelFlare: 0.014 * S, hemFlare: 0.020 * S
    });
    const overallsMesh = markNamedPart(makeMesh('mech_overalls', overallsGeo, matOverall));
    trunk.torsoPivot.add(overallsMesh);
    overallsGeo.dispose();

    const chestBibPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0.36, 0.004 * S);
    const pocketGeo = makeRoundedBox(0.072 * S, 0.056 * S, 0.020 * S, 0.008 * S, 2, 2.3);
    const chestPocket = makeMesh('chest_name_pocket', pocketGeo, matOverall);
    chestPocket.position.set(chestBibPos[0], trunk.toUpperTorsoY(chestBibPos[1]), chestBibPos[2]);
    chestPocket.rotation.y = 0.26;
    trunk.upperTorsoHost.add(chestPocket);
    pocketGeo.dispose();
    mountSurfaceDecal('chest_name_patch', chestPocket, matPatchDecal, [0.058 * S, 0.030 * S], { face: '+z', surfaceOffset: 0.0045 });

    const penPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, -0.34, 0.008 * S);
    const gaugePenGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, 0.068 * S], [0.003 * S, 0.078 * S], [0, 0.078 * S]], 10);
    const gaugePen = makeMesh('chest_tire_gauge', gaugePenGeo, matBrass);
    gaugePen.position.set(penPos[0], trunk.toUpperTorsoY(penPos[1] - 0.032 * S), penPos[2]);
    gaugePen.rotation.set(0.08, 0, -0.18);
    trunk.upperTorsoHost.add(gaugePen);
    gaugePenGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const btnY = L.torsoH * (0.28 + i * 0.16);
        const btnPos = torsoSpec.evalOuterSurfaceAt(btnY, 0, 0.003 * S);
        const btnGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.009 * S], [0.007 * S, 0.012 * S], [0, 0.012 * S]], 10);
        const btn = makeMesh(`overall_rivet_${i + 1}`, btnGeo, matBrass);
        btn.position.set(btnPos[0], btnPos[1], btnPos[2]);
        btn.rotation.x = Math.PI * 0.5;
        trunk.torsoPivot.add(btn);
        btnGeo.dispose();
    }

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.85, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.95, 0.006 * S);
    const diagStrapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.010 * S, strapWidth: 0.034 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    const diagStrap = markNamedPart(makeMesh('asym_tool_strap', diagStrapGeo, matLeather));
    trunk.torsoPivot.add(diagStrap);
    diagStrapGeo.dispose();

    const clipPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.54, 0.14, 0.014 * S);
    const clipGeo = makeRoundedBox(0.038 * S, 0.026 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    const strapClip = makeMesh('strap_brass_clip', clipGeo, matBrass);
    strapClip.position.set(clipPos[0], clipPos[1], clipPos[2]);
    strapClip.rotation.z = -0.58;
    trunk.torsoPivot.add(strapClip);
    clipGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('utility_tool_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.052 * S, 0.024 * S, 0.009 * S, 2, 2.5), 0.12);
    const beltBuckle = makeMesh('belt_brass_buckle', buckleGeo, matBrass);
    beltBuckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(beltBuckle);
    buckleGeo.dispose();

    const leftPouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, Math.PI * 0.48, 0.028 * S);
    const pouchGeo = makeRoundedBox(0.062 * S, 0.092 * S, 0.088 * S, 0.014 * S, 2, 2.3);
    const leftPouch = markNamedPart(makeMesh('hip_tool_pouch_l', pouchGeo, matLeather));
    leftPouch.position.set(leftPouchPos[0], leftPouchPos[1], leftPouchPos[2]);
    trunk.torsoPivot.add(leftPouch);
    pouchGeo.dispose();

    const driverHandleGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.014 * S, 0.048 * S], [0.010 * S, 0.062 * S], [0, 0.066 * S]], 10);
    const driverHandle = makeMesh('pouch_screwdriver', driverHandleGeo, matRag);
    driverHandle.position.set(leftPouchPos[0] + 0.004 * S, leftPouchPos[1] + 0.028 * S, leftPouchPos[2] + 0.018 * S);
    driverHandle.rotation.z = -0.14;
    trunk.torsoPivot.add(driverHandle);
    driverHandleGeo.dispose();

    const wrenchShaftGeo = makeRoundedBox(0.014 * S, 0.082 * S, 0.024 * S, 0.004 * S, 2, 2.2);
    const pouchWrench = makeMesh('pouch_spanner_head', wrenchShaftGeo, matSteel);
    pouchWrench.position.set(leftPouchPos[0] + 0.006 * S, leftPouchPos[1] + 0.036 * S, leftPouchPos[2] - 0.018 * S);
    pouchWrench.rotation.x = -0.16;
    trunk.torsoPivot.add(pouchWrench);
    wrenchShaftGeo.dispose();

    const ragPos = torsoSpec.evalOuterSurfaceAt(0.075 * S, -Math.PI * 0.62, 0.016 * S);
    const ragGeo = makeCurvedPatch(0.068 * S, 0.14 * S, 0.014 * S, 1.4, 0.9, { segX: 6, segY: 8, oval: 0.35 });
    const shopRag = markNamedPart(makeMesh('hanging_shop_rag', ragGeo, matRag));
    shopRag.position.set(ragPos[0], ragPos[1] - 0.052 * S, ragPos[2]);
    shopRag.rotation.set(0.18, -1.15, -0.12);
    trunk.torsoPivot.add(shopRag);
    ragGeo.dispose();

    if (toolRigTier >= 2) {
        const rightHolsterPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, -Math.PI * 0.44, 0.024 * S);
        const holsterGeo = makeRoundedBox(0.052 * S, 0.084 * S, 0.072 * S, 0.012 * S, 2, 2.3);
        const rightHolster = makeMesh('hip_meter_holster_r', holsterGeo, matRubber);
        rightHolster.position.set(rightHolsterPos[0], rightHolsterPos[1], rightHolsterPos[2]);
        trunk.torsoPivot.add(rightHolster);
        holsterGeo.dispose();

        const backSurfaceZ = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, Math.PI, 0.002 * S)[2];
        const packW = 0.21 * S;
        const packH = 0.24 * S;
        const packD = 0.095 * S;
        const packGeo = makeRecessedPanel(packW, packH, packD, 0.022 * S, 0.022 * S, 0.012 * S, { upAxis: '-z' });
        const dorsalPack = markNamedPart(makeMesh('dorsal_power_pack', packGeo, matSteel));
        dorsalPack.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.56), backSurfaceZ - packD * 0.44);
        trunk.upperTorsoHost.add(dorsalPack);
        packGeo.dispose();

        const rCan = 0.032 * S;
        for (const sgn of [-1, 1]) {
            const tankGeo = makeLatheProfile([
                [0, 0], [rCan * 0.85, 0], [rCan, 0.016 * S], [rCan, 0.16 * S],
                [rCan * 0.72, 0.185 * S], [rCan * 0.36, 0.198 * S], [0, 0.198 * S]
            ], 14);
            const tank = makeMesh(`dorsal_air_tank_${sgn > 0 ? 'l' : 'r'}`, tankGeo, matBrass);
            tank.position.set(sgn * 0.068 * S, trunk.toUpperTorsoY(L.torsoH * 0.36), backSurfaceZ - packD * 0.68);
            trunk.upperTorsoHost.add(tank);
            tankGeo.dispose();
        }

        const ledStripGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.018 * S, 0.005 * S, 2, 2.2);
        const ledStrip = makeMesh('dorsal_charge_indicator', ledStripGeo, matGlow, false);
        ledStrip.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.68), backSurfaceZ - packD * 0.88);
        trunk.upperTorsoHost.add(ledStrip);
        ledStripGeo.dispose();

        const rGauge = 0.034 * S;
        const gaugeBezelGeo = makeLatheProfile([[0, 0], [rGauge, 0], [rGauge, 0.016 * S], [rGauge * 0.86, 0.020 * S], [0, 0.020 * S]], 16);
        const gaugeBezel = makeMesh('dorsal_pressure_gauge', gaugeBezelGeo, matBrass);
        gaugeBezel.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.50), backSurfaceZ - packD * 0.86);
        gaugeBezel.rotation.x = -Math.PI * 0.5;
        trunk.upperTorsoHost.add(gaugeBezel);
        gaugeBezelGeo.dispose();
        mountSurfaceDecal('dorsal_gauge_face', gaugeBezel, matGaugeDecal, [rGauge * 1.56, rGauge * 1.56], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.058 * S, 0], [0.096 * S, 0.006 * S], [0.104 * S, 0.032 * S], [0.086 * S, 0.044 * S], [0.060 * S, 0.034 * S]
    ], 16);
    const shirtCollar = makeMesh('work_shirt_collar', collarGeo, matOverall);
    shirtCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0.004 * S);
    trunk.upperTorsoHost.add(shirtCollar);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('mech_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: '#3B2820', pupilShape: roleProfile.pupilShape,
            highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.004 * S], [0, 0.006 * S]], 10);
        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        blush.rotation.x = Math.PI * 0.5;
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.001 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'broad_veteran', mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        underHelmet: headgearStyle !== 'bandana_only',
        hasAhoge: headgearStyle === 'bandana_only'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'cap_goggles') {
        const capGeo = makeHelmetShell(L.headH, {
            style: 'hard_hat', expand: 1.07, crownExpand: 1.08, sideExpand: 1.06, backExpand: 1.07, brimWidth: 0.010 * S
        });
        const capMesh = markNamedPart(makeMesh('mechanic_cap_dome', capGeo, matOverall));
        capMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(capMesh);
        capGeo.dispose();

        const billPt = evalVinylHeadPoint(L.headH, 0, 22, 0.056 * S);
        const billGeo = makeRoundedBox(0.21 * S, 0.022 * S, 0.135 * S, 0.010 * S, 2, 2.4, 0.88);
        const capBill = makeMesh('mechanic_cap_bill', billGeo, matRubber);
        capBill.position.set(billPt[0], L.headH * 0.46 + billPt[1] - 0.004 * S, billPt[2] + 0.028 * S);
        capBill.rotation.x = 0.08;
        trunk.headPivot.add(capBill);
        billGeo.dispose();

        const badgePt = evalVinylHeadPoint(L.headH, 0, 44, 0.022 * S);
        const capBadgeGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.010 * S], [0, 0.010 * S]], 14);
        const capBadge = makeMesh('cap_front_badge', capBadgeGeo, matBrass);
        capBadge.position.set(badgePt[0], L.headH * 0.46 + badgePt[1], badgePt[2]);
        capBadge.rotation.x = Math.PI * 0.5 - 0.42;
        trunk.headPivot.add(capBadge);
        capBadgeGeo.dispose();
        mountSurfaceDecal('cap_badge_emblem', capBadge, matBadgeDecal, [0.056 * S, 0.056 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });

        const rGoggle = 0.044 * S;
        const goggleStrapPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360 - 180;
            const p = evalVinylHeadPoint(L.headH, az, 30, 0.026 * S);
            goggleStrapPts.push([p[0], L.headH * 0.46 + p[1], p[2]]);
        }
        const strapGeo = makeTaperedTube(goggleStrapPts, 0.012 * S, 28, 8, { profile: 'strap', aspect: 2.2, closed: true });
        trunk.headPivot.add(makeMesh('goggle_head_strap', strapGeo, matRubber));
        strapGeo.dispose();

        for (const sgn of [-1, 1]) {
            const gPt = evalVinylHeadPoint(L.headH, sgn * 22, 32, 0.034 * S);
            const cupGeo = makeLatheProfile([
                [0, 0], [rGoggle, 0], [rGoggle * 1.06, 0.018 * S], [rGoggle * 0.94, 0.032 * S], [0, 0.028 * S]
            ], 16);
            const cup = markNamedPart(makeMesh(`goggle_cup_${sgn > 0 ? 'l' : 'r'}`, cupGeo, matBrass));
            cup.position.set(gPt[0], L.headH * 0.46 + gPt[1], gPt[2]);
            cup.rotation.set(Math.PI * 0.5 - 0.32, sgn * 0.28, 0);
            trunk.headPivot.add(cup);
            cupGeo.dispose();

            const lensGeo = makeLatheProfile([[0, 0], [rGoggle * 0.78, 0], [rGoggle * 0.78, 0.008 * S], [0, 0.014 * S]], 14);
            const lens = makeMesh(`goggle_lens_${sgn > 0 ? 'l' : 'r'}`, lensGeo, matGlass, false);
            lens.position.set(0, 0.026 * S, 0);
            cup.add(lens);
            lensGeo.dispose();
        }
    } else if (headgearStyle === 'welding_helm') {
        const helmCfg = {
            style: 'combat_helm', expand: 1.09, crownExpand: 1.11, sideExpand: 1.08, backExpand: 1.09,
            faceOpenHalfWDeg: 52, faceTopElevDeg: 34, faceBotElevDeg: -26, chinGuard: false
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('welding_helmet_shell', helmGeo, matSteel));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle' });
        const visorMesh = markNamedPart(makeMesh('welding_goggle_visor', visorGeo, matGlass, false));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        for (const sgn of [-1, 1]) {
            const knobPt = evalVinylHeadPoint(L.headH, sgn * 88, 6, 0.032 * S);
            const knobGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.020 * S], [0.016 * S, 0.026 * S], [0, 0.026 * S]], 12);
            const knob = makeMesh(`helm_hinge_knob_${sgn > 0 ? 'l' : 'r'}`, knobGeo, matBrass);
            knob.position.set(knobPt[0], L.headH * 0.46 + knobPt[1], knobPt[2]);
            knob.rotation.z = -sgn * Math.PI * 0.5;
            trunk.headPivot.add(knob);
            knobGeo.dispose();
        }

        const lampPt = evalVinylHeadPoint(L.headH, 0, 56, 0.044 * S);
        const lampHousingGeo = makeRoundedBox(0.068 * S, 0.042 * S, 0.056 * S, 0.010 * S, 2, 2.3);
        const lampHousing = makeMesh('helm_work_headlamp', lampHousingGeo, matRubber);
        lampHousing.position.set(lampPt[0], L.headH * 0.46 + lampPt[1], lampPt[2]);
        lampHousing.rotation.x = 0.24;
        trunk.headPivot.add(lampHousing);
        lampHousingGeo.dispose();

        const lampLensGeo = makeRoundedBox(0.048 * S, 0.024 * S, 0.014 * S, 0.005 * S, 2, 2.2);
        const lampLens = makeMesh('helm_headlamp_lens', lampLensGeo, matGlow, false);
        lampLens.position.set(0, 0, 0.026 * S);
        lampHousing.add(lampLens);
        lampLensGeo.dispose();
    } else {
        const bandPts = [];
        for (let i = 0; i < 18; i++) {
            const az = (i / 18) * 360 - 180;
            const p = evalVinylHeadPoint(L.headH, az, 24, 0.014 * S);
            bandPts.push([p[0], L.headH * 0.46 + p[1], p[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.016 * S, 32, 8, { profile: 'strap', aspect: 2.4, closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('mechanic_head_bandana', bandGeo, matRag)));
        bandGeo.dispose();

        const knotPt = evalVinylHeadPoint(L.headH, 152, 20, 0.024 * S);
        const knotGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.034 * S, 0.012 * S, 2, 2.5);
        const knot = makeMesh('bandana_back_knot', knotGeo, matRag);
        knot.position.set(knotPt[0], L.headH * 0.46 + knotPt[1], knotPt[2]);
        trunk.headPivot.add(knot);
        knotGeo.dispose();

        const tailPts = [
            [knotPt[0], L.headH * 0.46 + knotPt[1], knotPt[2]],
            [knotPt[0] + 0.024 * S, L.headH * 0.46 + knotPt[1] - 0.055 * S, knotPt[2] - 0.032 * S],
            [knotPt[0] + 0.042 * S, L.headH * 0.46 + knotPt[1] - 0.115 * S, knotPt[2] - 0.048 * S]
        ];
        const tailGeo = makeTaperedTube(tailPts, [0.016 * S, 0.020 * S, 0.010 * S], 12, 8, { profile: 'ribbon', aspect: 0.45 });
        trunk.headPivot.add(makeMesh('bandana_tail_ribbon', tailGeo, matRag));
        tailGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.043 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.08, yEndFrac: 0.86, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.012 * S
        });
        arm.upperAttachFrame.add(makeMesh(`rolled_sleeve_${side}`, sleeveCuffGeo, matShirt));
        sleeveCuffGeo.dispose();

        const wristGuardGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.54, yEndFrac: 0.94, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`work_glove_cuff_${side}`, wristGuardGeo, matLeather));
        wristGuardGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['tool', 'weapon_melee', 'weapon_ranged'] : ['tool', 'shield', 'weapon_melee'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (toolRigTier >= 3) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.132 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`shoulder_guard_${side}`, pGeo, matSteel);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matOverall, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneePadGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.02, yEndFrac: 0.34, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`knee_pad_${side}`, kneePadGeo, matRubber));
        kneePadGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matRubber, hardware: matSteel
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['backpack', 'wings', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: toolRigTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.56, 0.10 * S, 0.04 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['tool', 'pickup']
    });

    addAutoCollider(animGroup, { name: 'col_mechanic_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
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