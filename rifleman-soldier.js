// Asset: rifleman_soldier | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Vinyl Chibi Infantry Rifleman (1.75m, hybrid skinned biped_humanoid, 3 headgear states, tactical plate carrier & field pack)

export const meta = {
    id: 'rifleman_soldier',
    name: 'Rifleman Soldier',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'soldier', 'rifleman', 'infantry', 'military', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_infantry', options: ['olive_infantry', 'desert_patrol', 'urban_night_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.20, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'combat_helm', options: ['combat_helm', 'goggle_helm', 'beret'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Infantry', values: { colorway: 'olive_infantry', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'combat_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Recon', values: { colorway: 'desert_patrol', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'beret', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Grenadier', values: { colorway: 'olive_infantry', accentColor: '', buildWidth: 1.20, pauldronsTier: 3, headgearStyle: 'goggle_helm', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Ops', values: { colorway: 'urban_night_ops', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'goggle_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Field Sergeant', values: { colorway: 'desert_patrol', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'beret', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_assault_rifle', 'military_field_backpack', 'combat_ammo_crate', 'sandbag_bunker_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeCurvedPatch, bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle, evalVinylHeadPoint,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_infantry', 'desert_patrol', 'urban_night_ops'], 'olive_infantry');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.20, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['combat_helm', 'goggle_helm', 'beret'], 'combat_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        olive_infantry: {
            fatigues: '#4B6344', armor: '#3D4E38', webbing: '#54402E', metal: '#4A525C',
            brass: '#D4A24C', beret: '#2F523B', skin: '#F2C2A2', hair: '#332720',
            visor: '#233645', beacon: '#3FB950', blush: '#E88878'
        },
        desert_patrol: {
            fatigues: '#C7AD82', armor: '#9E8560', webbing: '#634A34', metal: '#58534B',
            brass: '#D4A24C', beret: '#8E3E32', skin: '#ECBFA0', hair: '#3D2D20',
            visor: '#3C3022', beacon: '#FF9E2C', blush: '#E48474'
        },
        urban_night_ops: {
            fatigues: '#384250', armor: '#2B3340', webbing: '#222730', metal: '#727E8C',
            brass: '#B8C4D0', beret: '#273852', skin: '#E8BC9E', hair: '#252A34',
            visor: '#183044', beacon: '#00E5FF', blush: '#DE847A'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.olive_infantry;
    const beaconHex = resolveHex(accentColor, pal.beacon);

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
        soleH: 0.046 * S,
        packW: 0.23 * S * buildWidth,
        packH: 0.26 * S,
        packD: 0.105 * S
    });

    const matSkin = makeMat('mat_rifleman_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_rifleman_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.0 });
    const matFatigues = makeMat('mat_rifleman_fatigues', 'cloth_accent', { color: pal.fatigues, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matArmor = makeMat('mat_rifleman_armor', 'primary_surface', { color: pal.armor, roughness: 0.50, metalness: 0.08, microKind: 'panel_lines' });
    const matWebbing = makeMat('mat_rifleman_webbing', 'secondary_trim', { color: pal.webbing, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_rifleman_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_rifleman_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, hdrClearcoat: 0.32 });
    const matBeret = makeMat('mat_rifleman_beret', 'cloth_accent', { color: pal.beret, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matHair = makeMat('mat_rifleman_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matVisor = makeMat('mat_rifleman_visor', 'glass_clear', { color: pal.visor, roughness: 0.12, metalness: 0.34, hdrClearcoat: 0.9, hdrClearcoatRoughness: 0.06 });
    const matBeacon = makeMat('mat_rifleman_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.10,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.4 : 0.28,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('decal_unit_patch', (ctx, w, h) => {
        ctx.fillStyle = '#252B24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.max(6, w * 0.035);
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.62);
        ctx.lineTo(w * 0.28, h * 0.30);
        ctx.lineTo(w * 0.42, h * 0.62);
        ctx.lineTo(w * 0.28, h * 0.52);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('1ST INF', w * 0.46, h * 0.52, w * 0.46);
    }, { width: 256, height: 128, roughness: 0.72, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_infantry;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_rifleman_fatigues) matByName.mat_rifleman_fatigues.color.set(p.fatigues);
        if (matByName.mat_rifleman_armor) matByName.mat_rifleman_armor.color.set(p.armor);
        if (matByName.mat_rifleman_webbing) matByName.mat_rifleman_webbing.color.set(p.webbing);
        if (matByName.mat_rifleman_metal) matByName.mat_rifleman_metal.color.set(p.metal);
        if (matByName.mat_rifleman_brass) matByName.mat_rifleman_brass.color.set(p.brass);
        if (matByName.mat_rifleman_beret) matByName.mat_rifleman_beret.color.set(p.beret);
        if (matByName.mat_rifleman_visor) matByName.mat_rifleman_visor.color.set(p.visor);
        if (matByName.mat_rifleman_beacon) {
            matByName.mat_rifleman_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_rifleman_beacon, bHex, 0.28);
            setNightEmissive(matByName.mat_rifleman_beacon, bHex, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.205 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matFatigues);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matFatigues));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('tactical_tunic', tunicGeo, matFatigues)));
    tunicGeo.dispose();

    const vestGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.42, L.torsoH * 0.93, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S });
    const plateCarrier = markNamedPart(makeMesh('plate_carrier_vest', vestGeo, matArmor));
    plateCarrier.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(plateCarrier);
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('tactical_belt', beltGeo, matWebbing)));
    beltGeo.dispose();

    const slingGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.42, L.torsoH * 0.91, 0],
        [-L.torsoW * 0.44, 0.11 * S, 0],
        { mode: 'cross_chest', clearance: 0.026 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('rifle_sling_strap', slingGeo, matWebbing)));
    slingGeo.dispose();

    for (const [idx, ang] of [-0.34, 0, 0.34].entries()) {
        const pPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.47, ang, 0.010 * S);
        const pGeo = makeRoundedBox(0.056 * S, 0.095 * S, 0.036 * S, 0.009 * S, 2, 2.3);
        const pouch = makeMesh(`mag_pouch_${idx + 1}`, pGeo, matWebbing);
        pouch.position.set(pPos[0], trunk.toUpperTorsoY(pPos[1]), pPos[2]);
        pouch.rotation.y = ang;
        trunk.upperTorsoHost.add(pouch);
        pGeo.dispose();

        const snapGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.008 * S, 8);
        const snap = makeMesh(`mag_snap_${idx + 1}`, snapGeo, matBrass, false);
        snap.rotation.x = Math.PI * 0.5;
        snap.position.set(0, 0.022 * S, 0.019 * S);
        pouch.add(snap);
        snapGeo.dispose();
    }

    const patchAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.77, -0.24, 0.004 * S);
    const patchPlateGeo = makeRoundedBox(0.088 * S, 0.044 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    const chestPatchPlate = makeMesh('chest_patch_plate', patchPlateGeo, matWebbing, false);
    chestPatchPlate.position.set(patchAnchor[0], trunk.toUpperTorsoY(patchAnchor[1]), patchAnchor[2]);
    chestPatchPlate.rotation.y = -0.22;
    trunk.upperTorsoHost.add(chestPatchPlate);
    patchPlateGeo.dispose();
    mountSurfaceDecal('chest_unit_patch', chestPatchPlate, matPatchDecal, [0.076 * S, 0.034 * S], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, parent: chestPatchPlate
    });

    const micAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.80, 0.42, 0.014 * S);
    const micGeo = makeRoundedBox(0.036 * S, 0.056 * S, 0.026 * S, 0.008 * S, 2, 2.4);
    const radioMic = markNamedPart(makeMesh('chest_radio_mic', micGeo, matMetal));
    radioMic.position.set(micAnchor[0], trunk.toUpperTorsoY(micAnchor[1]), micAnchor[2]);
    radioMic.rotation.set(-0.18, 0.38, 0.10);
    trunk.upperTorsoHost.add(radioMic);
    micGeo.dispose();

    const micLedGeo = new THREE.SphereGeometry(0.006 * S, 8, 8);
    const micLed = makeMesh('chest_radio_led', micLedGeo, matBeacon, false);
    micLed.position.set(0.009 * S, 0.016 * S, 0.013 * S);
    radioMic.add(micLed);
    micLedGeo.dispose();

    const buckleAnchor = torsoSpec.evalOuterSurfaceAt(0.102 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.062 * S, 0.048 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const beltBuckle = makeMesh('belt_buckle', buckleGeo, matBrass, false);
    beltBuckle.position.set(buckleAnchor[0], buckleAnchor[1], buckleAnchor[2]);
    trunk.torsoPivot.add(beltBuckle);
    buckleGeo.dispose();

    const canteenAnchor = torsoSpec.evalOuterSurfaceAt(0.105 * S, -1.68, 0.018 * S);
    const canteenGeo = makeRoundedBox(0.058 * S, 0.105 * S, 0.072 * S, 0.018 * S, 2, 2.4);
    const canteen = markNamedPart(makeMesh('hip_canteen_r', canteenGeo, matArmor));
    canteen.position.set(canteenAnchor[0], canteenAnchor[1], canteenAnchor[2]);
    canteen.rotation.z = -0.10;
    trunk.torsoPivot.add(canteen);
    canteenGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, 0], [0.015 * S, 0], [0.015 * S, 0.022 * S], [0.012 * S, 0.026 * S], [0, 0.026 * S]
    ], 10);
    const canteenCap = makeMesh('hip_canteen_cap', capGeo, matMetal, false);
    canteenCap.position.set(0, 0.048 * S, 0);
    canteen.add(canteenCap);
    capGeo.dispose();

    const hipPouchAnchor = torsoSpec.evalOuterSurfaceAt(0.105 * S, 1.56, 0.016 * S);
    const hipPouchGeo = makeRoundedBox(0.052 * S, 0.092 * S, 0.078 * S, 0.014 * S, 2, 2.3);
    const hipPouchL = makeMesh('hip_pouch_l', hipPouchGeo, matWebbing);
    hipPouchL.position.set(hipPouchAnchor[0], hipPouchAnchor[1], hipPouchAnchor[2]);
    trunk.torsoPivot.add(hipPouchL);
    hipPouchGeo.dispose();

    const backCenter = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, Math.PI, 0.008 * S);
    const packZ = backCenter[2] - L.packD * 0.44;
    const packY = trunk.toUpperTorsoY(L.torsoH * 0.60);
    const packGeo = makeRoundedBox(L.packW, L.packH, L.packD, 0.024 * S, 2, 2.4, 0.94);
    const fieldPack = markNamedPart(makeMesh('back_field_pack', packGeo, matArmor));
    fieldPack.position.set(0, packY, packZ);
    trunk.upperTorsoHost.add(fieldPack);
    packGeo.dispose();

    const packFlapGeo = makeRoundedBox(L.packW * 0.94, 0.068 * S, L.packD * 0.96, 0.016 * S, 2, 2.4);
    const packFlap = makeMesh('pack_top_flap', packFlapGeo, matWebbing);
    packFlap.position.set(0, L.packH * 0.34, -0.010 * S);
    fieldPack.add(packFlap);
    packFlapGeo.dispose();

    const bedrollGeo = makeLatheProfile([
        [0, -L.packW * 0.48], [0.036 * S, -L.packW * 0.48], [0.042 * S, -L.packW * 0.36],
        [0.042 * S, L.packW * 0.36], [0.036 * S, L.packW * 0.48], [0, L.packW * 0.48]
    ], 14);
    const bedroll = makeMesh('pack_bedroll', bedrollGeo, matFatigues);
    bedroll.rotation.z = Math.PI * 0.5;
    bedroll.position.set(0, L.packH * 0.56, 0.004 * S);
    fieldPack.add(bedroll);
    bedrollGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const strapGeo = makeRoundedBox(0.022 * S, L.packH * 0.88, L.packD * 0.24, 0.005 * S, 2, 2.4);
        const strap = makeMesh(`pack_strap_${tag}`, strapGeo, matWebbing);
        strap.position.set(sgn * L.packW * 0.28, 0.02 * S, -L.packD * 0.44);
        fieldPack.add(strap);
        strapGeo.dispose();

        const bGeo = makeRoundedBox(0.028 * S, 0.024 * S, 0.014 * S, 0.004 * S, 2, 2.4);
        const bMesh = makeMesh(`pack_buckle_${tag}`, bGeo, matBrass, false);
        bMesh.position.set(sgn * L.packW * 0.28, -0.025 * S, -L.packD * 0.52);
        fieldPack.add(bMesh);
        bGeo.dispose();
    }

    const antBaseGeo = new THREE.CylinderGeometry(0.014 * S, 0.018 * S, 0.042 * S, 10);
    const antBase = makeMesh('radio_antenna_base', antBaseGeo, matMetal);
    antBase.position.set(-L.packW * 0.40, L.packH * 0.46, 0.010 * S);
    fieldPack.add(antBase);
    antBaseGeo.dispose();

    const antGeo = makeTaperedTube([
        [0, 0.01 * S, 0],
        [-0.012 * S, 0.16 * S, -0.018 * S],
        [-0.028 * S, 0.34 * S, -0.048 * S]
    ], [0.0065 * S, 0.0045 * S, 0.003 * S], 10, 8);
    const antMast = markNamedPart(makeMesh('radio_antenna_mast', antGeo, matMetal));
    antBase.add(antMast);
    antGeo.dispose();

    const antTipGeo = new THREE.SphereGeometry(0.009 * S, 8, 8);
    const antTip = makeMesh('radio_antenna_led', antTipGeo, matBeacon, false);
    antTip.position.set(-0.028 * S, 0.342 * S, -0.048 * S);
    antBase.add(antTip);
    antTipGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.022 * S], [0.068 * S, -0.022 * S], [0.080 * S, -0.008 * S],
        [0.075 * S, 0.020 * S], [0.063 * S, 0.024 * S], [0, 0.024 * S]
    ], 16);
    const collarMesh = makeMesh('neck_collar', collarGeo, matFatigues);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: pal.armor, highlightStyle: 'single', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = new THREE.SphereGeometry(0.024 * L.headH, 10, 8);
        blushGeo.scale(1.35, 0.62, 0.35);
        const blush = makeMesh(`blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        underHelmet: headgearStyle !== 'beret', hasAhoge: false
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'combat_helm' || headgearStyle === 'goggle_helm') {
        const helmCfg = {
            style: 'combat_helm',
            expand: 1.08,
            crownExpand: 1.09,
            sideExpand: 1.08,
            backExpand: 1.10,
            wallThick: 0.016 * S,
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 24,
            faceBotElevDeg: -16,
            browOverhang: 0.016 * S,
            napeDropDeg: 20
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
        const helmMesh = markNamedPart(makeMesh('combat_helmet', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const shroudPt = evalVinylHeadPoint(L.headH, 0, 44, 0.025 * S);
        const shroudGeo = makeRoundedBox(0.056 * S, 0.052 * S, 0.026 * S, 0.007 * S, 2, 2.4);
        const shroudMesh = makeMesh('helm_nvg_shroud', shroudGeo, matMetal);
        shroudMesh.position.set(shroudPt[0], L.headH * 0.46 + shroudPt[1], shroudPt[2]);
        shroudMesh.rotation.x = -0.52;
        trunk.headPivot.add(shroudMesh);
        shroudGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const railPt = evalVinylHeadPoint(L.headH, sgn * 84, 18, 0.024 * S);
            const railGeo = makeRoundedBox(0.018 * S, 0.032 * S, 0.095 * S, 0.005 * S, 2, 2.4);
            const railMesh = makeMesh(`helm_rail_${tag}`, railGeo, matWebbing);
            railMesh.position.set(railPt[0], L.headH * 0.46 + railPt[1], railPt[2]);
            trunk.headPivot.add(railMesh);
            railGeo.dispose();
        }

        const strobePt = evalVinylHeadPoint(L.headH, -72, 34, 0.028 * S);
        const strobeGeo = makeRoundedBox(0.026 * S, 0.024 * S, 0.044 * S, 0.006 * S, 2, 2.4);
        const strobeMesh = makeMesh('helm_strobe', strobeGeo, matMetal);
        strobeMesh.position.set(strobePt[0], L.headH * 0.46 + strobePt[1], strobePt[2]);
        strobeMesh.rotation.set(-0.22, -0.32, 0.25);
        trunk.headPivot.add(strobeMesh);
        strobeGeo.dispose();

        const strobeLedGeo = new THREE.SphereGeometry(0.009 * S, 8, 8);
        const strobeLed = makeMesh('helm_strobe_led', strobeLedGeo, matBeacon, false);
        strobeLed.position.set(0, 0, 0.022 * S);
        strobeMesh.add(strobeLed);
        strobeLedGeo.dispose();

        if (headgearStyle === 'goggle_helm') {
            const visorPivot = mountPivotAtLocal(
                'visor_pivot',
                trunk.headPivot,
                [0, L.headH * 0.46 + 0.035 * S, 0.018 * S],
                { role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] } }
            );
            const visorGeo = makeHelmetVisor(L.headH, {
                ...helmCfg,
                visorStyle: 'combat_goggle',
                visorThick: 0.010 * S,
                pivotOrigin: [0, 0.035 * S, 0.018 * S]
            });
            const visorMesh = markNamedPart(makeMesh('helm_goggle_visor', visorGeo, matVisor));
            visorPivot.add(visorMesh);
            visorGeo.dispose();
        }
    } else {
        const beretGroup = new THREE.Group();
        beretGroup.name = 'tactical_beret_group';
        beretGroup.position.set(0.016 * S, L.headH * 0.46 + L.headH * 0.34, -0.008 * S);
        beretGroup.rotation.set(-0.08, 0.06, -0.22);
        trunk.headPivot.add(beretGroup);

        const beretBandGeo = makeLatheProfile([
            [0, -0.024 * S], [L.headRx * 0.96, -0.024 * S], [L.headRx * 1.02, 0.0],
            [L.headRx * 0.98, 0.022 * S], [0, 0.022 * S]
        ], 20);
        const beretBand = makeMesh('beret_band', beretBandGeo, matWebbing);
        beretGroup.add(beretBand);
        beretBandGeo.dispose();

        const beretCrownGeo = makeSmoothBlob(L.headRx * 1.12, { wSeg: 18, hSeg: 14, amp: 0.04, freq: 2.2, scaleX: 1.08, scaleY: 0.42, scaleZ: 1.06, seed: 17 });
        const beretCrown = markNamedPart(makeMesh('tactical_beret', beretCrownGeo, matBeret));
        beretCrown.position.set(-0.028 * S, 0.052 * S, -0.006 * S);
        beretGroup.add(beretCrown);
        beretCrownGeo.dispose();

        const flashGeo = makeRoundedBox(0.044 * S, 0.052 * S, 0.016 * S, 0.006 * S, 2, 2.4);
        const flashMesh = makeMesh('beret_flash_badge', flashGeo, matBrass, false);
        flashMesh.position.set(0.065 * S, 0.036 * S, L.headRz * 0.96);
        flashMesh.rotation.y = 0.30;
        beretGroup.add(flashMesh);
        flashGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matFatigues, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.049 * S, rEnd: 0.043 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.009 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, cuffGeo, matWebbing));
        cuffGeo.dispose();

        const elbowGeo = makeRoundedBox(0.064 * S, 0.072 * S, 0.032 * S, 0.012 * S, 2, 2.4);
        const elbowPad = makeMesh(`elbow_pad_${side}`, elbowGeo, matArmor);
        elbowPad.position.set(0, -0.022 * S, -0.046 * S);
        arm.lowerAttachFrame.add(elbowPad);
        elbowGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matWebbing, {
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
                [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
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
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rivetGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.014 * S, 8);
            const rivet = makeMesh(`pauldron_rivet_${side}`, rivetGeo, matBrass, false);
            rivet.position.set(sgn * (pW * 0.34), 0.044 * S, 0);
            pPivot.add(rivet);
            rivetGeo.dispose();

            if (pauldronsTier >= 3) {
                const subW = pW * 0.88;
                const subGeo = bakeConvexEdgeHighlight(
                    makeCurvedPatch(subW, 0.095 * S, 0.018 * S, 2.4 / Math.max(0.05, subW), 1.2 / Math.max(0.05, 0.095 * S), { oval: 0.68 }),
                    0.10
                );
                const subMesh = makeMesh(`pauldron_brassard_${side}`, subGeo, matMetal);
                subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.58);
                subMesh.position.set(sgn * (pW * 0.48), -0.026 * S, 0);
                pPivot.add(subMesh);
                subGeo.dispose();
            }
        }
    }

    let legRRef = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matFatigues, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        if (side === 'r') legRRef = leg;
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const pocketGeo = makeRoundedBox(0.036 * S, 0.115 * S, 0.088 * S, 0.010 * S, 2, 2.3);
        const cargoPocket = makeMesh(`cargo_pocket_${side}`, pocketGeo, matFatigues);
        cargoPocket.position.set(sgn * 0.062 * S, -L.upperLegLen * 0.46, 0.008 * S);
        leg.upperAttachFrame.add(cargoPocket);
        pocketGeo.dispose();

        const kneeStrapGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.02, yEndFrac: 0.22, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`knee_strap_${side}`, kneeStrapGeo, matWebbing));
        kneeStrapGeo.dispose();

        const kneePadGeo = makeRoundedBox(0.078 * S, 0.084 * S, 0.036 * S, 0.014 * S, 2, 2.4);
        const kneePad = markNamedPart(makeMesh(`knee_pad_${side}`, kneePadGeo, matArmor));
        kneePad.position.set(0, -0.026 * S, 0.054 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneePadGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matWebbing, sole: matMetal, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), packZ - L.packD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    if (legRRef) {
        addSocket('thigh_holster_r', legRRef.upperBone, [-0.076 * S, -L.upperLegLen * 0.44, 0.012 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_ranged', 'weapon_melee']
        });
    }
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.06 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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