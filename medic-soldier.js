// Asset: medic_soldier | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Field Medic Soldier (Vinyl Chibi Tactical Combat Medic · Hybrid Soft-Rigged Biped)
// Rig: biped_humanoid (lite_11 / standard_15) + hinged goggle visor + tier 2/3 pauldrons

export const meta = {
    id: 'medic_soldier',
    name: 'Field Medic Soldier',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'medic', 'soldier', 'military', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_medic', options: ['olive_medic', 'arctic_corpsman', 'urban_trauma'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.90, max: 1.20, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'medic_helmet', options: ['medic_helmet', 'goggle_helmet', 'field_cap'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Field Medic', values: { colorway: 'olive_medic', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'medic_helmet', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Corpsman', values: { colorway: 'olive_medic', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'field_cap', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Trauma Unit', values: { colorway: 'arctic_corpsman', accentColor: '', buildWidth: 1.20, pauldronsTier: 3, headgearStyle: 'goggle_helmet', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Medevac', values: { colorway: 'urban_trauma', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'goggle_helmet', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Patrol', values: { colorway: 'arctic_corpsman', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'medic_helmet', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_medkit_case', 'combat_carbine_rifle', 'field_stretcher_cot', 'military_ambulance_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_medic', 'arctic_corpsman', 'urban_trauma'], 'olive_medic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.20, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['medic_helmet', 'goggle_helmet', 'field_cap'], 'medic_helmet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        olive_medic: {
            uniform: '#4A5D46', vest: '#363C38', helmet: '#465742', leather: '#4D3727',
            metal: '#8D98A4', badge: '#F2F5F8', cross: '#C93B4B', skin: '#F4C6A8',
            hair: '#3B2820', iris: '#3B7A57', glow: '#00E5FF', glass: '#8FD3F4'
        },
        arctic_corpsman: {
            uniform: '#DCE4EC', vest: '#465362', helmet: '#CBD6E0', leather: '#3B424C',
            metal: '#B4C0CC', badge: '#F7FAFC', cross: '#C93B4B', skin: '#F2C1A0',
            hair: '#2B303C', iris: '#2F6FD6', glow: '#38BDF8', glass: '#9CE0FF'
        },
        urban_trauma: {
            uniform: '#39424E', vest: '#232932', helmet: '#2E3640', leather: '#2A2F38',
            metal: '#7D8896', badge: '#EDF1F5', cross: '#D94352', skin: '#E8BCA0',
            hair: '#262A34', iris: '#4E8F8A', glow: '#00E5FF', glass: '#7CC6E8'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.olive_medic;
    const glowHex = resolveHex(accentColor, pal.glow);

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
        shoulderHalfW: 0.196 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        packW: 0.23 * S,
        packH: 0.27 * S,
        packD: 0.105 * S
    });

    const matSkin = makeMat('mat_medic_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_medic_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matUniform = makeMat('mat_medic_uniform', 'primary_surface', { color: pal.uniform, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matVest = makeMat('mat_medic_vest', 'secondary_trim', { color: pal.vest, roughness: 0.76, metalness: 0.04, microKind: 'cloth_fold' });
    const matHelmet = makeMat('mat_medic_helmet', 'primary_surface', { color: pal.helmet, roughness: 0.48, metalness: 0.08, hdrClearcoat: 0.20 });
    const matLeather = makeMat('mat_medic_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_medic_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matBadge = makeMat('mat_medic_badge', 'cloth_accent', { color: pal.badge, roughness: 0.52, metalness: 0.02 });
    const matCross = makeMat('mat_medic_cross', 'cloth_accent', { color: pal.cross, roughness: 0.44, metalness: 0.04 });
    const matHair = makeMat('mat_medic_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_medic_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_medic_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matPackDecal = makeCanvasDecal('decal_medpack_cross', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F2F5F8';
        ctx.fillRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx.strokeStyle = '#363C38';
        ctx.lineWidth = Math.max(4, w * 0.03);
        ctx.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(w * 0.40, h * 0.19, w * 0.20, h * 0.62);
        ctx.fillRect(w * 0.19, h * 0.40, w * 0.62, h * 0.20);
    }, { size: 256, roughness: 0.52, metalness: 0.02 });

    const matChestTagDecal = makeCanvasDecal('decal_medic_chest_tag', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F2F5F8';
        ctx.fillRect(w * 0.04, h * 0.08, w * 0.92, h * 0.84);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(w * 0.16, h * 0.22, w * 0.11, h * 0.56);
        ctx.fillRect(w * 0.09, h * 0.39, w * 0.25, h * 0.22);
        ctx.fillStyle = '#232932';
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('MED-01', w * 0.40, h * 0.52, w * 0.50);
    }, { width: 256, height: 128, roughness: 0.50, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_medic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_medic_uniform) matByName.mat_medic_uniform.color.set(p.uniform);
        if (matByName.mat_medic_vest) matByName.mat_medic_vest.color.set(p.vest);
        if (matByName.mat_medic_helmet) matByName.mat_medic_helmet.color.set(p.helmet);
        if (matByName.mat_medic_leather) matByName.mat_medic_leather.color.set(p.leather);
        if (matByName.mat_medic_metal) matByName.mat_medic_metal.color.set(p.metal);
        if (matByName.mat_medic_badge) matByName.mat_medic_badge.color.set(p.badge);
        if (matByName.mat_medic_cross) matByName.mat_medic_cross.color.set(p.cross);
        if (matByName.mat_medic_glass) matByName.mat_medic_glass.color.set(p.glass);
        if (matByName.mat_medic_glow) {
            matByName.mat_medic_glow.color.set(g);
            setDayEmissive(matByName.mat_medic_glow, g, 0.22);
            setNightEmissive(matByName.mat_medic_glow, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matUniform);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matUniform));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.09 * S, L.torsoH * 0.94, {
        isArmorPlate: true, clearance: 0.012 * S, thickness: 0.018 * S
    });
    const vestMesh = markNamedPart(makeMesh('tactical_vest', vestGeo, matVest));
    vestMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(vestMesh);
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.125 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(makeMesh('utility_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.085 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.056 * S, 0.046 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckleMesh = makeMesh('belt_buckle', buckleGeo, matMetal, false);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const slingGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0.02 * S],
        [-L.torsoW * 0.42, 0.11 * S, 0.02 * S],
        { mode: 'cross_chest', inBackMountSpace: false, clearance: 0.020 * S, strapWidth: 0.034 * S, strapThick: 0.010 * S }
    );
    const slingMesh = makeMesh('medic_sling_strap', slingGeo, matLeather);
    slingMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(slingMesh);
    slingGeo.dispose();

    for (const [idx, sgn] of [-1, 1].entries()) {
        const pPos = torsoSpec.evalOuterSurfaceAt(0.175 * S, sgn * 0.40, 0.014 * S);
        const pouchGeo = makeRoundedBox(0.068 * S, 0.082 * S, 0.038 * S, 0.010 * S, 2, 2.3);
        const pouch = makeMesh(`chest_pouch_${idx === 0 ? 'r' : 'l'}`, pouchGeo, matLeather);
        pouch.position.set(pPos[0], trunk.toUpperTorsoY(pPos[1]), pPos[2]);
        pouch.rotation.y = sgn * 0.34;
        trunk.upperTorsoHost.add(pouch);
        pouchGeo.dispose();

        const snapGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.010 * S, 8);
        const snap = makeMesh(`chest_pouch_snap_${idx === 0 ? 'r' : 'l'}`, snapGeo, matMetal, false);
        snap.rotation.x = Math.PI * 0.5;
        snap.position.set(0, 0.014 * S, 0.020 * S);
        pouch.add(snap);
        snapGeo.dispose();
    }

    const chestTagPos = torsoSpec.evalOuterSurfaceAt(0.32 * S, 0.24, 0.008 * S);
    const tagPlateGeo = makeRoundedBox(0.086 * S, 0.044 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    const tagPlate = makeMesh('chest_id_plate', tagPlateGeo, matVest);
    tagPlate.position.set(chestTagPos[0], trunk.toUpperTorsoY(chestTagPos[1]), chestTagPos[2]);
    tagPlate.rotation.y = 0.20;
    trunk.upperTorsoHost.add(tagPlate);
    tagPlateGeo.dispose();
    mountSurfaceDecal('chest_id_decal', tagPlate, matChestTagDecal, [0.076 * S, 0.036 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    const radioPos = torsoSpec.evalOuterSurfaceAt(0.32 * S, -0.42, 0.014 * S);
    const radioGeo = makeRoundedBox(0.042 * S, 0.068 * S, 0.028 * S, 0.008 * S, 2, 2.4);
    const radioBody = makeMesh('chest_radio_body', radioGeo, matVest);
    radioBody.position.set(radioPos[0], trunk.toUpperTorsoY(radioPos[1]), radioPos[2]);
    radioBody.rotation.y = -0.34;
    trunk.upperTorsoHost.add(radioBody);
    radioGeo.dispose();

    const antGeo = makeTaperedTube([[0.010 * S, 0.028 * S, 0], [0.014 * S, 0.145 * S, -0.012 * S]], [0.0045 * S, 0.0025 * S], 6, 6);
    radioBody.add(makeMesh('chest_radio_antenna', antGeo, matMetal, false));
    antGeo.dispose();

    const radioLedGeo = new THREE.SphereGeometry(0.0065 * S, 8, 8);
    const radioLed = makeMesh('chest_radio_led', radioLedGeo, matGlow, false);
    radioLed.position.set(-0.008 * S, 0.018 * S, 0.014 * S);
    radioBody.add(radioLed);
    radioLedGeo.dispose();

    const backSurfaceZ = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, Math.PI, 0)[2];
    const packCenterZ = backSurfaceZ - L.packD * 0.42;
    const packCenterY = trunk.toUpperTorsoY(L.torsoH * 0.55);

    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.024 * S, 2, 2.35), 0.10);
    const packBody = markNamedPart(makeMesh('dorsal_medpack', packGeo, matVest));
    packBody.position.set(0, packCenterY, packCenterZ);
    trunk.upperTorsoHost.add(packBody);
    packGeo.dispose();

    const packLidGeo = makeRoundedBox(L.packW * 0.94, 0.056 * S, L.packD * 0.96, 0.016 * S, 2, 2.4);
    const packLid = makeMesh('medpack_lid', packLidGeo, matUniform);
    packLid.position.set(0, L.packH * 0.42, -0.008 * S);
    packBody.add(packLid);
    packLidGeo.dispose();

    const handleGeo = makeTaperedTube([
        [-0.048 * S, L.packH * 0.50, 0],
        [-0.036 * S, L.packH * 0.62, -0.004 * S],
        [0.036 * S, L.packH * 0.62, -0.004 * S],
        [0.048 * S, L.packH * 0.50, 0]
    ], 0.009 * S, 10, 6);
    packBody.add(makeMesh('medpack_handle', handleGeo, matLeather, false));
    handleGeo.dispose();

    for (const [idx, sgn] of [-1, 1].entries()) {
        const strapGeo = makeRoundedBox(0.024 * S, L.packH * 0.86, L.packD + 0.014 * S, 0.006 * S, 2, 2.4);
        const strap = makeMesh(`medpack_strap_${idx === 0 ? 'r' : 'l'}`, strapGeo, matLeather);
        strap.position.set(sgn * L.packW * 0.30, -0.004 * S, 0);
        packBody.add(strap);
        strapGeo.dispose();
    }

    mountSurfaceDecal('medpack_cross_decal', packBody, matPackDecal, [L.packW * 0.58, L.packW * 0.58], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, -0.025 * S]
    });

    const rRoll = 0.032 * S;
    const rollGeo = makeLatheProfile([
        [0, -0.105 * S], [rRoll * 0.92, -0.105 * S], [rRoll, -0.092 * S],
        [rRoll, 0.092 * S], [rRoll * 0.92, 0.105 * S], [0, 0.105 * S]
    ], 12);
    const rollMesh = makeMesh('medpack_trauma_roll', rollGeo, matUniform);
    rollMesh.position.set(-(L.packW * 0.5 + rRoll * 0.68), -0.01 * S, 0.004 * S);
    packBody.add(rollMesh);
    rollGeo.dispose();

    for (const [idx, yOff] of [-0.052 * S, 0.052 * S].entries()) {
        const bandGeo = new THREE.CylinderGeometry(rRoll + 0.006 * S, rRoll + 0.006 * S, 0.016 * S, 12);
        const band = makeMesh(`medpack_roll_band_${idx + 1}`, bandGeo, matLeather, false);
        band.position.set(0, yOff, 0);
        rollMesh.add(band);
        bandGeo.dispose();
    }

    const rCan = 0.024 * S;
    const canGeo = makeLatheProfile([
        [0, -0.068 * S], [rCan * 0.9, -0.068 * S], [rCan, -0.056 * S],
        [rCan, 0.052 * S], [rCan * 0.72, 0.068 * S], [0, 0.068 * S]
    ], 12);
    const ivBottle = makeMesh('medpack_iv_glass', canGeo, matGlass, false);
    ivBottle.position.set(L.packW * 0.5 + rCan * 0.72, -0.02 * S, 0.004 * S);
    packBody.add(ivBottle);
    canGeo.dispose();

    const coreGeo = new THREE.CylinderGeometry(rCan * 0.64, rCan * 0.64, 0.088 * S, 10);
    ivBottle.add(makeMesh('medpack_iv_core', coreGeo, matGlow, false));
    coreGeo.dispose();

    const capGeo = new THREE.CylinderGeometry(rCan * 0.78, rCan * 0.84, 0.022 * S, 10);
    const ivCap = makeMesh('medpack_iv_cap', capGeo, matMetal, false);
    ivCap.position.set(0, 0.064 * S, 0);
    ivBottle.add(ivCap);
    capGeo.dispose();

    const rNeck = 0.058 * S;
    const neckGeo = new THREE.CylinderGeometry(rNeck * 0.94, rNeck * 1.04, 0.11 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [rNeck * 1.02, -0.022 * S], [rNeck * 1.38, -0.022 * S],
        [rNeck * 1.44, 0.006 * S], [rNeck * 1.26, 0.032 * S], [rNeck * 1.04, 0.028 * S]
    ], 16);
    const collarMesh = makeMesh('uniform_collar', collarGeo, matUniform);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.iris, highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = new THREE.SphereGeometry(0.020 * S, 10, 8);
        blushGeo.scale(1.35, 0.72, 0.35);
        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        underHelmet: headgearStyle !== 'field_cap'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'medic_helmet' || headgearStyle === 'goggle_helmet') {
        const helmCfg = {
            style: 'combat_helm', expand: 1.11, crownExpand: 1.13, sideExpand: 1.11, backExpand: 1.12,
            wallThick: 0.018 * S, faceOpenHalfWDeg: 56, faceTopElevDeg: 22, faceBotElevDeg: -38,
            brimWidth: 0.014 * S, napeDropDeg: 18
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('medic_combat_helmet', helmGeo, matHelmet));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const frontBadgePt = evalVinylHeadPoint(L.headH, 0, 42, 0.034 * S);
        const badgeGroup = new THREE.Group();
        badgeGroup.name = 'helmet_medic_emblem';
        badgeGroup.position.set(frontBadgePt[0], L.headH * 0.46 + frontBadgePt[1], frontBadgePt[2]);
        badgeGroup.rotation.x = -0.62;
        trunk.headPivot.add(badgeGroup);

        const discGeo = new THREE.CylinderGeometry(0.044 * S, 0.046 * S, 0.012 * S, 16);
        const disc = makeMesh('helmet_badge_disc', discGeo, matBadge, false);
        disc.rotation.x = Math.PI * 0.5;
        badgeGroup.add(disc);
        discGeo.dispose();

        const crossVGeo = makeRoundedBox(0.016 * S, 0.056 * S, 0.008 * S, 0.002 * S, 1, 2.2);
        const crossV = makeMesh('helmet_cross_v', crossVGeo, matCross, false);
        crossV.position.set(0, 0, 0.006 * S);
        badgeGroup.add(crossV);
        crossVGeo.dispose();

        const crossHGeo = makeRoundedBox(0.056 * S, 0.016 * S, 0.008 * S, 0.002 * S, 1, 2.2);
        const crossH = makeMesh('helmet_cross_h', crossHGeo, matCross, false);
        crossH.position.set(0, 0, 0.006 * S);
        badgeGroup.add(crossH);
        crossHGeo.dispose();

        const lampPt = evalVinylHeadPoint(L.headH, 76, 16, 0.032 * S);
        const lampHousingGeo = makeRoundedBox(0.026 * S, 0.030 * S, 0.054 * S, 0.007 * S, 2, 2.4);
        const lampHousing = makeMesh('helmet_lamp_housing', lampHousingGeo, matMetal);
        lampHousing.position.set(lampPt[0], L.headH * 0.46 + lampPt[1], lampPt[2]);
        trunk.headPivot.add(lampHousing);
        lampHousingGeo.dispose();

        const lampLensGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.010 * S, 10);
        const lampLens = makeMesh('helmet_lamp_lens', lampLensGeo, matGlow, false);
        lampLens.rotation.x = Math.PI * 0.5;
        lampLens.position.set(0, 0, 0.026 * S);
        lampHousing.add(lampLens);
        lampLensGeo.dispose();

        if (headgearStyle === 'goggle_helmet') {
            const visorPivotOrigin = [0, 0.04 * S, 0.02 * S];
            const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [
                visorPivotOrigin[0], L.headH * 0.46 + visorPivotOrigin[1], visorPivotOrigin[2]
            ], { role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 0] } });

            const visorGeo = makeHelmetVisor(L.headH, {
                ...helmCfg, visorStyle: 'combat_goggle', pivotOrigin: visorPivotOrigin
            });
            visorPivot.add(markNamedPart(makeMesh('medic_tactical_visor', visorGeo, matGlass, false)));
            visorGeo.dispose();
        }
    } else {
        const capGeo = makeHelmetShell(L.headH, {
            style: 'dome_helm', expand: 1.07, crownExpand: 1.08, sideExpand: 1.07, backExpand: 1.07,
            wallThick: 0.012 * S, frontCutRatio: 0.22, sideCutRatio: 0.16, backCutRatio: 0.10,
            brimWidth: 0.040 * S, browOverhang: 0.032 * S
        });
        const capMesh = markNamedPart(makeMesh('medic_field_cap', capGeo, matHelmet));
        capMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(capMesh);
        capGeo.dispose();

        const capBadgePt = evalVinylHeadPoint(L.headH, 0, 44, 0.024 * S);
        const capPatchGeo = makeRoundedBox(0.044 * S, 0.044 * S, 0.012 * S, 0.005 * S, 2, 2.3);
        const capPatch = makeMesh('cap_medic_patch', capPatchGeo, matBadge, false);
        capPatch.position.set(capBadgePt[0], L.headH * 0.46 + capBadgePt[1], capBadgePt[2]);
        capPatch.rotation.x = -0.60;
        trunk.headPivot.add(capPatch);
        capPatchGeo.dispose();

        const micPt = evalVinylHeadPoint(L.headH, -88, -6, 0.014 * S);
        const earCupGeo = new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.022 * S, 12);
        const earCup = makeMesh('comms_earcup_r', earCupGeo, matVest);
        earCup.rotation.z = Math.PI * 0.5;
        earCup.position.set(micPt[0], L.headH * 0.46 + micPt[1], micPt[2]);
        trunk.headPivot.add(earCup);
        earCupGeo.dispose();

        const boomGeo = makeTaperedTube([
            [micPt[0], L.headH * 0.46 + micPt[1], micPt[2]],
            [micPt[0] - 0.012 * S, L.headH * 0.46 + micPt[1] - 0.026 * S, micPt[2] + 0.08 * S],
            [-0.042 * S, L.headH * 0.46 - 0.068 * S, L.headRz + 0.022 * S]
        ], [0.005 * S, 0.004 * S, 0.007 * S], 8, 6);
        trunk.headPivot.add(makeMesh('comms_mic_boom', boomGeo, matMetal, false));
        boomGeo.dispose();
    }

    const legLimitScale = pauldronsTier >= 3 ? 0.78 : 1.0;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matUniform, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        if (side === 'l') {
            const bandGeo = makeConformedLimbCuff(arm, {
                segment: 'upper', yStartFrac: 0.30, yEndFrac: 0.64,
                clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
            });
            arm.upperAttachFrame.add(markNamedPart(makeMesh('medic_armband_l', bandGeo, matBadge)));
            bandGeo.dispose();

            const armCrossVGeo = makeRoundedBox(0.008 * S, 0.042 * S, 0.014 * S, 0.002 * S, 1, 2.2);
            const armCrossV = makeMesh('armband_cross_v', armCrossVGeo, matCross, false);
            armCrossV.position.set(0.068 * S, -L.upperArmLen * 0.47, 0);
            arm.upperAttachFrame.add(armCrossV);
            armCrossVGeo.dispose();

            const armCrossHGeo = makeRoundedBox(0.008 * S, 0.014 * S, 0.042 * S, 0.002 * S, 1, 2.2);
            const armCrossH = makeMesh('armband_cross_h', armCrossHGeo, matCross, false);
            armCrossH.position.set(0.068 * S, -L.upperArmLen * 0.47, 0);
            arm.upperAttachFrame.add(armCrossH);
            armCrossHGeo.dispose();

            const scannerGeo = makeRoundedBox(0.036 * S, 0.054 * S, 0.022 * S, 0.006 * S, 2, 2.4);
            const scanner = makeMesh('wrist_triage_scanner', scannerGeo, matVest);
            scanner.position.set(0.038 * S, -L.lowerArmLen * 0.56, 0.026 * S);
            scanner.rotation.y = 0.55;
            arm.lowerAttachFrame.add(scanner);
            scannerGeo.dispose();

            const scanLedGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.008 * S, 0.002 * S, 1, 2.2);
            const scanLed = makeMesh('wrist_scanner_led', scanLedGeo, matGlow, false);
            scanLed.position.set(0, 0.006 * S, 0.010 * S);
            scanner.add(scanLed);
            scanLedGeo.dispose();
        }

        const bracerGeo = makeConformedLimbCuff(arm, {
            clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matLeather));
        bracerGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.034 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.12 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.13 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.13 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matVest);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const subGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.88, 0.095 * S, 0.018 * S, 2.6 / Math.max(0.05, pW), 1.2 / Math.max(0.05, 0.095 * S), { oval: 0.78 }), 0.10);
                const subMesh = makeMesh(`pauldron_guard_${side}`, subGeo, matMetal);
                subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.58);
                subMesh.position.set(sgn * (pW * 0.52), -0.028 * S, 0);
                pPivot.add(subMesh);
                subGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matUniform, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const upperLegSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: {
                x: [Math.round(-42 * legLimitScale), Math.round(36 * legLimitScale)],
                y: [-20, 20], z: [-18, 18]
            }
        };
        registerJoint(leg.upperBone, upperLegSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeRoundedBox(0.072 * S, 0.076 * S, 0.032 * S, 0.014 * S, 2, 2.5);
        const kneePad = makeMesh(`knee_pad_${side}`, kneeGeo, matVest);
        kneePad.position.set(0, -0.022 * S, 0.050 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        if (side === 'r') {
            const thighPouchGeo = makeRoundedBox(0.044 * S, 0.108 * S, 0.082 * S, 0.012 * S, 2, 2.3);
            const thighPouch = makeMesh('thigh_med_pouch_r', thighPouchGeo, matLeather);
            thighPouch.position.set(-0.064 * S, -L.upperLegLen * 0.48, 0.008 * S);
            leg.upperAttachFrame.add(thighPouch);
            thighPouchGeo.dispose();

            const thighTabGeo = makeRoundedBox(0.008 * S, 0.032 * S, 0.032 * S, 0.002 * S, 1, 2.2);
            const thighTab = makeMesh('thigh_pouch_badge_r', thighTabGeo, matBadge, false);
            thighTab.position.set(-0.022 * S, 0.012 * S, 0);
            thighPouch.add(thighTab);
            thighTabGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matVest, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.13 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, packCenterY, packCenterZ - L.packD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD + L.packD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.092 * S, 0.095 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-(L.hipSpreadX + 0.092 * S), 0.085 * S, 0.02 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['weapon_ranged', 'tool']
    });

    addAutoCollider(animGroup, { name: 'col_medic_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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