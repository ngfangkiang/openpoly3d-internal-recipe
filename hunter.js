// Asset: hunter | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Wilderness Hunter (ranger_assassin track, vinyl_chibi 4.2x proportions)
// Features: Asymmetric bandolier + pouches, hood/bandana headgear, fur pauldron tiers, back bedroll & guild crest

export const meta = {
    id: 'hunter',
    name: 'Wilderness Hunter',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'hunter', 'ranger', 'fantasy', 'wilderness', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forest_tracker', options: ['forest_tracker', 'snow_stalker', 'shadow_poacher'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.18, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'ranger_hood', options: ['ranger_hood', 'scout_bandana', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forest Tracker', values: { colorway: 'forest_tracker', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'ranger_hood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Swift Scout', values: { colorway: 'forest_tracker', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Apex Big-Game Hunter', values: { colorway: 'snow_stalker', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'ranger_hood', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Stalker', values: { colorway: 'shadow_poacher', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'scout_bandana', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Highland Tracker', values: { colorway: 'snow_stalker', accentColor: '#FF9E2C', buildWidth: 0.97, pauldronsTier: 3, headgearStyle: 'scout_bandana', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['hunter_recurve_bow', 'leather_arrow_quiver', 'wilderness_hunting_knife', 'wolf_hound_companion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle, makeHoodShell, evalVinylHeadPoint,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidScarf,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forest_tracker', 'snow_stalker', 'shadow_poacher'], 'forest_tracker');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['ranger_hood', 'scout_bandana', 'none'], 'ranger_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        forest_tracker: {
            tunic: '#3B8C5A', leather: '#5A3A22', fur: '#7A583B', scarf: '#C93B4B',
            metal: '#D4A24C', skin: '#F4C6A8', hair: '#3B2820', wood: '#9C6B3F', gem: '#3FB950'
        },
        snow_stalker: {
            tunic: '#4D6478', leather: '#333D47', fur: '#DCE4EC', scarf: '#2F6FD6',
            metal: '#B8C4D0', skin: '#F6CEB4', hair: '#2B303C', wood: '#876342', gem: '#00E5FF'
        },
        shadow_poacher: {
            tunic: '#353242', leather: '#24222C', fur: '#4D4858', scarf: '#9E3342',
            metal: '#C99A44', skin: '#E8BCA0', hair: '#262A34', wood: '#6E4726', gem: '#FF9E2C'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.forest_tracker;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rNeckTop: 0.055 * S,
        rNeckBot: 0.062 * S,
        rEye: 0.064 * 0.42 * S,
        rBedroll: 0.048 * S,
        rCanteen: 0.042 * S,
        rRopeCoil: 0.044 * S
    });

    const matSkin = makeMat('mat_hunter_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_hunter_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matTunic = makeMat('mat_hunter_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matScarf = makeMat('mat_hunter_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_hunter_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matFur = makeMat('mat_hunter_fur', 'primary_surface', { color: pal.fur, roughness: 0.90, metalness: 0.0, microKind: 'cloth' });
    const matWood = makeMat('mat_hunter_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matMetal = makeMat('mat_hunter_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_hunter_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_hunter_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.4,
        nightUseAccent: true
    });

    const matGuildCrest = makeCanvasDecal('mat_hunter_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#3B281A';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.47, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.036;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.26);
        ctx.lineTo(cx, cy + h * 0.26);
        ctx.moveTo(cx - w * 0.12, cy - h * 0.14);
        ctx.lineTo(cx, cy - h * 0.26);
        ctx.lineTo(cx + w * 0.12, cy - h * 0.14);
        ctx.stroke();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.03;
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(cx + sgn * w * 0.06, cy + h * 0.08);
            ctx.quadraticCurveTo(cx + sgn * w * 0.26, cy, cx + sgn * w * 0.22, cy - h * 0.20);
            ctx.moveTo(cx + sgn * w * 0.18, cy - h * 0.04);
            ctx.lineTo(cx + sgn * w * 0.29, cy - h * 0.08);
            ctx.stroke();
        }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.52, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forest_tracker;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_hunter_tunic) matByName.mat_hunter_tunic.color.set(p.tunic);
        if (matByName.mat_hunter_leather) matByName.mat_hunter_leather.color.set(p.leather);
        if (matByName.mat_hunter_fur) matByName.mat_hunter_fur.color.set(p.fur);
        if (matByName.mat_hunter_scarf) matByName.mat_hunter_scarf.color.set(p.scarf);
        if (matByName.mat_hunter_metal) matByName.mat_hunter_metal.color.set(p.metal);
        if (matByName.mat_hunter_skin) matByName.mat_hunter_skin.color.set(p.skin);
        if (matByName.mat_hunter_hair) matByName.mat_hunter_hair.color.set(p.hair);
        if (matByName.mat_hunter_wood) matByName.mat_hunter_wood.color.set(p.wood);
        if (matByName.mat_hunter_gem) {
            matByName.mat_hunter_gem.color.set(g);
            setDayEmissive(matByName.mat_hunter_gem, g, 0.22);
            setNightEmissive(matByName.mat_hunter_gem, g, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('hunter_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.015 * S, openFrontDeg: 26, lapelFlare: 0.012 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('hunter_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const vestGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.38, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S, openFrontDeg: 18
    });
    const vestMesh = markNamedPart(makeMesh('hunter_jerkin', vestGeo, matLeather));
    vestMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(vestMesh);
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('hunter_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleFrame = makeMesh('belt_buckle_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.054 * S, 0.022 * S, 0.008 * S, 2, 2.5), 0.12), matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);

    const beltPin = makeMesh('belt_buckle_pin', makeRoundedBox(0.022 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.2), matLeather, false);
    beltPin.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(beltPin);

    // Asymmetric chest bandolier strap + 3 dart pouches + glowing tracker charm (core_pivot)
    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.32, L.torsoH * 0.90, 0.015 * S],
        [-L.torsoW * 0.44, 0.10 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('hunter_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const pouchAnchors = [
        { y: L.torsoH * 0.68, ang: 0.34, name: 'bandolier_pouch_1' },
        { y: L.torsoH * 0.50, ang: 0.02, name: 'bandolier_pouch_2' },
        { y: L.torsoH * 0.32, ang: -0.32, name: 'bandolier_pouch_3' }
    ];
    for (const pa of pouchAnchors) {
        const p = torsoSpec.evalOuterSurfaceAt(pa.y, pa.ang, 0.018 * S);
        const pouch = makeMesh(pa.name, makeRoundedBox(0.036 * S, 0.048 * S, 0.024 * S, 0.008 * S, 2, 2.3), matLeather);
        pouch.position.set(p[0], p[1], p[2]);
        pouch.rotation.set(0, pa.ang, -0.45);
        trunk.torsoPivot.add(pouch);
        const stud = makeMesh(`${pa.name}_stud`, new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.008 * S, 8), matMetal, false);
        stud.rotation.x = Math.PI * 0.5;
        stud.position.set(p[0] + Math.sin(pa.ang) * 0.012 * S, p[1], p[2] + Math.cos(pa.ang) * 0.012 * S);
        trunk.torsoPivot.add(stud);
    }

    const charmPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, -0.42, 0.012 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [charmPos[0], trunk.toUpperTorsoY(charmPos[1]), charmPos[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-20, 20] }
    });
    const charmSetting = makeMesh('tracker_charm_ring', bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.046 * S, 0.016 * S, 0.010 * S, 2, 2.4), 0.14), matMetal);
    charmSetting.rotation.y = -0.42;
    corePivot.add(charmSetting);
    const charmGem = makeMesh('tracker_charm_gem', new THREE.OctahedronGeometry(0.015 * S, 0), matGem, false);
    charmGem.position.set(Math.sin(-0.42) * 0.008 * S, 0, Math.cos(-0.42) * 0.008 * S);
    corePivot.add(charmGem);

    // Asymmetric waist gear: left hip leather pouch, right hip canteen + rope coil
    const hipPouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, Math.PI * 0.46, 0.020 * S);
    const hipPouch = markNamedPart(makeMesh('hip_pouch_l', makeRoundedBox(0.072 * S, 0.088 * S, 0.056 * S, 0.014 * S, 2, 2.3), matLeather));
    hipPouch.position.set(hipPouchPos[0], hipPouchPos[1] - 0.02 * S, hipPouchPos[2]);
    hipPouch.rotation.z = 0.08;
    trunk.torsoPivot.add(hipPouch);
    const hipPouchFlap = makeMesh('hip_pouch_flap_l', makeRoundedBox(0.078 * S, 0.036 * S, 0.062 * S, 0.010 * S, 2, 2.2), matFur);
    hipPouchFlap.position.set(hipPouchPos[0], hipPouchPos[1] + 0.016 * S, hipPouchPos[2]);
    hipPouchFlap.rotation.z = 0.08;
    trunk.torsoPivot.add(hipPouchFlap);
    const hipPouchClasp = makeMesh('hip_pouch_clasp_l', makeRoundedBox(0.016 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.2), matMetal, false);
    hipPouchClasp.position.set(hipPouchPos[0] + 0.034 * S, hipPouchPos[1] - 0.004 * S, hipPouchPos[2]);
    trunk.torsoPivot.add(hipPouchClasp);

    const canteenPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.46, 0.022 * S);
    const canteenGeo = makeLatheProfile([
        [0, -0.044 * S], [0.028 * S, -0.042 * S], [L.rCanteen, -0.018 * S],
        [L.rCanteen, 0.022 * S], [0.026 * S, 0.042 * S], [0.014 * S, 0.052 * S], [0, 0.052 * S]
    ], 14, [0.72, 1.0, 1.0]);
    const canteen = markNamedPart(makeMesh('hunter_canteen_r', canteenGeo, matWood));
    canteen.position.set(canteenPos[0], canteenPos[1] - 0.018 * S, canteenPos[2] + 0.025 * S);
    canteen.rotation.z = -0.14;
    trunk.torsoPivot.add(canteen);
    canteenGeo.dispose();

    const canteenStopper = makeMesh('canteen_stopper_r', new THREE.CylinderGeometry(0.011 * S, 0.013 * S, 0.018 * S, 8), matLeather, false);
    canteenStopper.position.set(canteenPos[0] + 0.008 * S, canteenPos[1] + 0.038 * S, canteenPos[2] + 0.025 * S);
    canteenStopper.rotation.z = -0.14;
    trunk.torsoPivot.add(canteenStopper);

    const ropePts = [];
    for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ropePts.push([0, Math.sin(a) * L.rRopeCoil, Math.cos(a) * L.rRopeCoil]);
    }
    const ropeGeo = makeTaperedTube(ropePts, 0.012 * S, 16, 8, { closed: true });
    const ropeMesh = makeMesh('hunter_rope_coil_r', ropeGeo, matWood);
    ropeMesh.position.set(canteenPos[0] - 0.006 * S, canteenPos[1] - 0.022 * S, canteenPos[2] - 0.055 * S);
    ropeMesh.rotation.z = -0.12;
    trunk.torsoPivot.add(ropeMesh);
    ropeGeo.dispose();

    // Back-3/4 Focal Anchor: Hunter back harness plate + guild crest decal + rolled fur bedroll
    const backOuterZ = -(L.torsoD * 0.5 + 0.030 * S);
    const backHarness = markNamedPart(makeMesh('back_harness_plate', makeRoundedBox(0.185 * S, 0.185 * S, 0.030 * S, 0.012 * S, 2, 2.4), matLeather));
    backHarness.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.62), backOuterZ);
    trunk.upperTorsoHost.add(backHarness);
    mountSurfaceDecal('hunter_guild_crest', backHarness, matGuildCrest, [0.115 * S, 0.115 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    for (const sgn of [-1, 1]) {
        const hRing = makeMesh(`back_harness_ring_${sgn > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12), matMetal, false);
        hRing.position.set(sgn * 0.072 * S, trunk.toUpperTorsoY(L.torsoH * 0.72), backOuterZ - 0.014 * S);
        trunk.upperTorsoHost.add(hRing);
    }

    const bedrollGeo = makeLatheProfile([
        [0, -0.125 * S], [L.rBedroll * 0.92, -0.122 * S], [L.rBedroll, -0.095 * S],
        [L.rBedroll, 0.095 * S], [L.rBedroll * 0.92, 0.122 * S], [0, 0.125 * S]
    ], 14);
    const bedroll = markNamedPart(makeMesh('hunter_bedroll', bedrollGeo, matFur));
    bedroll.rotation.z = Math.PI * 0.5;
    bedroll.position.set(0, 0.105 * S, -(L.torsoD * 0.5 + 0.058 * S));
    trunk.torsoPivot.add(bedroll);
    bedrollGeo.dispose();

    for (const sgn of [-1, 1]) {
        const bStrap = makeMesh(`bedroll_strap_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(L.rBedroll + 0.006 * S, L.rBedroll + 0.006 * S, 0.022 * S, 12), matLeather);
        bStrap.rotation.z = Math.PI * 0.5;
        bStrap.position.set(sgn * 0.068 * S, 0.105 * S, -(L.torsoD * 0.5 + 0.058 * S));
        trunk.torsoPivot.add(bStrap);
    }

    // Neck bridge + sculpted collar + Vinyl Head + Eyes + Facial Morphs
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeckTop, L.rNeckBot, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.066 * S, 0], [0.088 * S, 0.012 * S], [0.082 * S, 0.044 * S], [0.064 * S, 0.046 * S], [0, 0.038 * S]
    ], 16);
    const collarMesh = makeMesh('hunter_neck_collar', collarGeo, matFur);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.028 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('hunter_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: gemHex, pupilShape: roleProfile.pupilShape,
            highlightStyle: roleProfile.highlightStyle, showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });

        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.016 * S, 0.008 * S, 0.005 * S, 1, 2.2), matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        underHelmet: headgearStyle === 'ranger_hood',
        hasAhoge: headgearStyle === 'none'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'ranger_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'ranger_pointed', expand: 1.08, wallThick: 0.015 * S,
            faceOpenHalfWDeg: 58, faceTopElevDeg: 38, browPeak: 0.022 * S, tailLength: 0.14 * S
        });
        const hoodMesh = markNamedPart(makeMesh('hunter_ranger_hood', hoodGeo, matTunic));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const hoodTipPt = evalVinylHeadPoint(L.headH, 0, 46, 0.036 * S);
        const hoodBrooch = makeMesh('hood_brow_pin', makeRoundedBox(0.028 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.2), matMetal, false);
        hoodBrooch.position.set(hoodTipPt[0], L.headH * 0.46 + hoodTipPt[1], hoodTipPt[2]);
        trunk.headPivot.add(hoodBrooch);
    } else if (headgearStyle === 'scout_bandana') {
        const bandPts = [];
        for (let i = 0; i <= 18; i++) {
            const az = -180 + (i / 18) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 22, 0.012 * S);
            bandPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.018 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.6 });
        trunk.headPivot.add(markNamedPart(makeMesh('scout_bandana_band', bandGeo, matScarf)));
        bandGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 22, 0.024 * S);
        const browPlate = makeMesh('bandana_crest_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.030 * S, 0.014 * S, 0.005 * S, 2, 2.4), 0.12), matMetal);
        browPlate.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        trunk.headPivot.add(browPlate);

        for (const sgn of [-1, 1]) {
            const knotPt = evalVinylHeadPoint(L.headH, 180 + sgn * 8, 18, 0.016 * S);
            const tailGeo = makeTaperedTube([
                [knotPt[0], L.headH * 0.46 + knotPt[1], knotPt[2]],
                [knotPt[0] + sgn * 0.035 * S, L.headH * 0.46 + knotPt[1] - 0.055 * S, knotPt[2] - 0.045 * S],
                [knotPt[0] + sgn * 0.055 * S, L.headH * 0.46 + knotPt[1] - 0.115 * S, knotPt[2] - 0.075 * S]
            ], [0.016 * S, 0.018 * S, 0.007 * S], 10, 6, { profile: 'ribbon', aspect: 1.5 });
            trunk.headPivot.add(makeMesh(`bandana_tail_${sgn > 0 ? 'l' : 'r'}`, tailGeo, matScarf));
            tailGeo.dispose();
        }
    }

    // Skinned Arms, Archer Bracers, Mitten Hands & Asymmetric Pauldron Tiers
    const armRefs = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        armRefs[side] = arm;
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matLeather));
        bracerGeo.dispose();

        const guardStrap = makeMesh(`bracer_trim_${side}`, makeRoundedBox(0.018 * S, 0.075 * S, 0.036 * S, 0.005 * S, 1, 2.2), matMetal, false);
        guardStrap.position.set(sgn * 0.050 * S, -L.lowerArmLen * 0.48, 0);
        arm.lowerAttachFrame.add(guardStrap);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        // Asymmetric pauldron progression: tier 2 adds left bow-arm fur pauldron; tier 3 adds both
        const enablePauldron = (pauldronsTier === 2 && side === 'l') || pauldronsTier >= 3;
        if (enablePauldron) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.034 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.88 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const furTrim = makeMesh(`pauldron_fur_${side}`, makeRoundedBox(pW * 0.78, 0.036 * S, 0.138 * S, 0.014 * S, 2, 2.4), matFur);
            furTrim.position.set(sgn * (pW * 0.22), 0.036 * S, 0);
            furTrim.rotation.z = -sgn * 0.24;
            pPivot.add(furTrim);

            const rivet = makeMesh(`pauldron_rivet_${side}`, new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.012 * S, 8), matMetal, false);
            rivet.position.set(sgn * (pW * 0.46), 0.028 * S, 0.032 * S);
            pPivot.add(rivet);
        }
    }

    // Skinned Legs (relaxed ranger limits), Knee Guards, Thigh Holster & Stylized Boots
    const legRefs = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        legRefs[side] = leg;
        const relaxedUpperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-48, 48], y: [-24, 24], z: [-28, 28] } };
        registerJoint(leg.upperBone, relaxedUpperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneePad = makeMesh(`knee_guard_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.062 * S, 0.024 * S, 0.010 * S, 2, 2.4), 0.10), matLeather);
        kneePad.position.set(0, -0.022 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneePad);

        if (side === 'r') {
            const thighStrapGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.36, yEndFrac: 0.56, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
            leg.upperAttachFrame.add(makeMesh('thigh_holster_strap_r', thighStrapGeo, matLeather));
            thighStrapGeo.dispose();

            const holsterPad = makeMesh('thigh_holster_pad_r', makeRoundedBox(0.024 * S, 0.074 * S, 0.042 * S, 0.008 * S, 2, 2.3), matMetal);
            holsterPad.position.set(-(0.068 * S + 0.010 * S), -L.upperLegLen * 0.46, 0.008 * S);
            leg.upperAttachFrame.add(holsterPad);
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Wind-swept Ranger Scarf (autonomous skinned scarf_1..3_bone chain)
    buildHumanoidScarf(torsoSpec, trunk, matScarf, { scale: S, side: 'l', tasselMat: matMetal });

    // Mandatory Baseline & Ranger Role Extension Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.5 + 0.044 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [0.065 * S, trunk.toUpperTorsoY(L.torsoH * 0.70), -(L.torsoD * 0.5 + 0.046 * S)], [0, Math.PI, -0.34], {
        accepts: ['ammo_quiver']
    });
    addSocket('thigh_holster_r', legRefs.r.upperBone, [-(0.068 * S + 0.022 * S), -L.upperLegLen * 0.46, 0.010 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_hunter_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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