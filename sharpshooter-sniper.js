// Asset: sharpshooter_sniper | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi tactical sharpshooter sniper with modular headgear, articulated optic/visor, bandolier, recon pack, and skinned scarf.
export const meta = {
    id: 'sharpshooter_sniper',
    name: 'Sharpshooter Sniper',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'sniper', 'sharpshooter', 'ranger', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_recon', options: ['olive_recon', 'desert_ghost', 'arctic_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'recon_hood', options: ['recon_hood', 'tactical_helm', 'beret_cap'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Recon', values: { colorway: 'olive_recon', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'recon_hood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Spotter', values: { colorway: 'desert_ghost', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'beret_cap', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Marksman', values: { colorway: 'olive_recon', accentColor: '#FF9E2C', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'tactical_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Ghost', values: { colorway: 'arctic_ops', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'tactical_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Scout', values: { colorway: 'desert_ghost', accentColor: '#3FB950', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'recon_hood', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_sniper_rifle', 'ghillie_ammo_pack', 'spotter_rangefinder', 'military_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHelmetVisor, makeHoodShell,
        mountPivotAtLocal, makeOffsetGroup, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_recon', 'desert_ghost', 'arctic_ops'], 'olive_recon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['recon_hood', 'tactical_helm', 'beret_cap'], 'recon_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        olive_recon: {
            cloth: '#3E5C45', scarf: '#2E4635', leather: '#4A3828', metal: '#3C444E',
            brass: '#D4A24C', skin: '#F4C6A8', hair: '#2D231E', optic: '#3FB950', visor: '#1F3A36'
        },
        desert_ghost: {
            cloth: '#C7AE85', scarf: '#9E8159', leather: '#66492F', metal: '#525964',
            brass: '#D8A64E', skin: '#ECC0A2', hair: '#3B2820', optic: '#FF9E2C', visor: '#3A2C1D'
        },
        arctic_ops: {
            cloth: '#D9E4EC', scarf: '#9CB0C0', leather: '#333C4A', metal: '#6E7C8B',
            brass: '#B8C4D0', skin: '#F2C6AE', hair: '#262A34', optic: '#00E5FF', visor: '#1A3142'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.olive_recon;
    const opticHex = resolveHex(accentColor, pal.optic);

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
        packW: 0.22 * S,
        packH: 0.24 * S,
        packD: 0.11 * S
    });

    const matSkin = makeMat('mat_sniper_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matCloth = makeMat('mat_sniper_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matScarf = makeMat('mat_sniper_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_sniper_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_sniper_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, hdrClearcoat: 0.25 });
    const matBrass = makeMat('mat_sniper_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_sniper_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matOpticGlass = makeMat('mat_sniper_optic_glass', 'glass_clear', {
        color: pal.visor, roughness: 0.10, metalness: 0.22,
        transparent: true, opacity: 0.52, depthWrite: false
    });
    const matOpticCore = makeMat('mat_sniper_optic_core', 'emissive_core', {
        color: opticHex, roughness: 0.12, metalness: 0.10,
        emissive: opticHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: opticHex, dayEmissiveIntensity: 0.30,
        nightEmissive: opticHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matUnitPatch = makeCanvasDecal('mat_sniper_patch_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252B33';
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 22);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = opticHex;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, w * 0.20, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.16);
        ctx.lineTo(w * 0.5, h * 0.72);
        ctx.moveTo(w * 0.22, h * 0.44);
        ctx.lineTo(w * 0.78, h * 0.44);
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('RECON-07', w * 0.5, h * 0.87, w * 0.76);
    }, { size: 256, roughness: 0.62, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_recon;
        const g = rHex(applied.accentColor, p.optic);
        if (matByName.mat_sniper_cloth) matByName.mat_sniper_cloth.color.set(p.cloth);
        if (matByName.mat_sniper_scarf) matByName.mat_sniper_scarf.color.set(p.scarf);
        if (matByName.mat_sniper_leather) matByName.mat_sniper_leather.color.set(p.leather);
        if (matByName.mat_sniper_metal) matByName.mat_sniper_metal.color.set(p.metal);
        if (matByName.mat_sniper_brass) matByName.mat_sniper_brass.color.set(p.brass);
        if (matByName.mat_sniper_optic_glass) matByName.mat_sniper_optic_glass.color.set(p.visor);
        if (matByName.mat_sniper_optic_core) {
            matByName.mat_sniper_optic_core.color.set(g);
            setDayEmissive(matByName.mat_sniper_optic_core, g, 0.30);
            setNightEmissive(matByName.mat_sniper_optic_core, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('sniper_pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('sniper_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const jacketGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 18, lapelFlare: 0.014 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('sniper_field_jacket', jacketGeo, matCloth)));
    jacketGeo.dispose();

    const vestGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.88, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const vestMesh = markNamedPart(makeMesh('sniper_tactical_vest', vestGeo, matMetal));
    vestMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(vestMesh);
    vestGeo.dispose();

    for (const [idx, ang] of [-0.40, 0, 0.40].entries()) {
        const pPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.54, ang, 0.008 * S);
        const pouchGeo = makeRoundedBox(0.056 * S, 0.082 * S, 0.034 * S, 0.008 * S, 2, 2.5);
        const pouch = makeMesh(`chest_mag_pouch_${idx + 1}`, pouchGeo, matLeather);
        pouch.position.set(pPos[0], trunk.toUpperTorsoY(pPos[1]), pPos[2]);
        pouch.rotation.y = ang;
        trunk.upperTorsoHost.add(pouch);
        pouchGeo.dispose();
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('sniper_utility_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.060 * S, 0.048 * S, 0.024 * S, 0.008 * S, 2, 2.6), 0.12);
    const buckle = makeMesh('sniper_belt_buckle', buckleGeo, matBrass, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const hipCasePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 1.32, 0.016 * S);
    const hipCaseGeo = makeRoundedBox(0.048 * S, 0.088 * S, 0.068 * S, 0.010 * S, 2, 2.5);
    const hipCase = markNamedPart(makeMesh('hip_rangefinder_case_l', hipCaseGeo, matLeather));
    hipCase.position.set(hipCasePos[0], hipCasePos[1], hipCasePos[2]);
    trunk.torsoPivot.add(hipCase);
    hipCaseGeo.dispose();

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0.02 * S],
        [-L.torsoW * 0.44, 0.13 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.042 * S, strapWidth: 0.040 * S, strapThick: 0.011 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('sniper_ammo_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const rShell = 0.0085 * S;
    const shellGeo = makeLatheProfile([
        [0, -0.026 * S], [rShell, -0.026 * S], [rShell, 0.008 * S],
        [rShell * 0.62, 0.020 * S], [0, 0.032 * S]
    ], 10);
    for (let i = 0; i < 4; i++) {
        const u = 0.24 + i * 0.16;
        const yShell = L.torsoH * (0.86 - u * 0.64);
        const angShell = (0.48 - u * 1.12);
        const sPos = torsoSpec.evalOuterSurfaceAt(yShell, angShell, 0.026 * S);
        const cartridge = makeMesh(`bandolier_shell_${i + 1}`, shellGeo, matBrass, false);
        cartridge.position.set(sPos[0], sPos[1], sPos[2]);
        cartridge.rotation.set(0.10, angShell, -0.58);
        trunk.torsoPivot.add(cartridge);
    }
    shellGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0.060 * S, 0], [0.078 * S, 0], [0.084 * S, 0.044 * S],
        [0.072 * S, 0.050 * S], [0.062 * S, 0.044 * S], [0.060 * S, 0]
    ], 18);
    const collarMesh = makeMesh('sniper_tactical_collar', collarGeo, matCloth);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const packGroup = markNamedPart(K.makeGroup('sniper_recon_pack'));
    const backZ = -(L.torsoD * 0.5 + L.packD * 0.5 + 0.012 * S);
    packGroup.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.56), backZ);
    trunk.upperTorsoHost.add(packGroup);

    const packBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.020 * S, 2, 2.4), 0.08);
    const packBody = makeMesh('recon_pack_body', packBodyGeo, matCloth);
    packGroup.add(packBody);
    packBodyGeo.dispose();

    mountSurfaceDecal('recon_pack_patch', packBody, matUnitPatch, [0.11 * S, 0.11 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: packGroup
    });

    const tarpGeo = makeLatheProfile([
        [0, -0.105 * S], [0.042 * S, -0.105 * S], [0.046 * S, 0], [0.042 * S, 0.105 * S], [0, 0.105 * S]
    ], 14);
    const tarpMesh = makeMesh('recon_pack_tarp_roll', tarpGeo, matScarf);
    tarpMesh.rotation.z = Math.PI * 0.5;
    tarpMesh.position.set(0, L.packH * 0.5 + 0.026 * S, 0.005 * S);
    packGroup.add(tarpMesh);
    tarpGeo.dispose();

    for (const sgn of [-1, 1]) {
        const strapGeo = makeRoundedBox(0.018 * S, 0.10 * S, 0.10 * S, 0.004 * S, 2, 2.4);
        const strap = makeMesh(`recon_tarp_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matLeather, false);
        strap.position.set(sgn * 0.062 * S, L.packH * 0.5 + 0.026 * S, 0.005 * S);
        packGroup.add(strap);
        strapGeo.dispose();
    }

    const radioGeo = makeRoundedBox(0.056 * S, 0.11 * S, 0.044 * S, 0.008 * S, 2, 2.5);
    const radioBox = makeMesh('recon_radio_unit', radioGeo, matMetal);
    radioBox.position.set(-L.packW * 0.5 - 0.018 * S, 0.02 * S, 0.008 * S);
    packGroup.add(radioBox);
    radioGeo.dispose();

    const radioLedGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.014 * S, 0.003 * S, 2, 2.4);
    const radioLed = makeMesh('recon_radio_led', radioLedGeo, matOpticCore, false);
    radioLed.position.set(-L.packW * 0.5 - 0.018 * S, 0.052 * S, -0.014 * S);
    packGroup.add(radioLed);
    radioLedGeo.dispose();

    const antennaGeo = makeTaperedTube([
        [-L.packW * 0.5 - 0.018 * S, 0.068 * S, 0.008 * S],
        [-L.packW * 0.5 - 0.026 * S, 0.24 * S, -0.012 * S],
        [-L.packW * 0.5 - 0.040 * S, 0.40 * S, -0.036 * S]
    ], [0.007 * S, 0.0045 * S, 0.003 * S], 10, 8);
    packGroup.add(makeMesh('recon_whip_antenna', antennaGeo, matMetal, false));
    antennaGeo.dispose();

    const canteenGeo = makeLatheProfile([
        [0, -0.048 * S], [0.030 * S, -0.046 * S], [0.034 * S, 0],
        [0.028 * S, 0.040 * S], [0.014 * S, 0.050 * S], [0.014 * S, 0.062 * S], [0, 0.062 * S]
    ], 12);
    const canteen = makeMesh('recon_side_canteen', canteenGeo, matMetal);
    canteen.position.set(L.packW * 0.5 + 0.022 * S, -0.02 * S, 0.006 * S);
    packGroup.add(canteen);
    canteenGeo.dispose();

    const headMesh = markNamedPart(makeMesh('sniper_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: opticHex, showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: 'stoic_line'
    });

    if (headgearStyle === 'recon_hood') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'ranger_pointed', faceOpenHalfWDeg: 52, browOverhang: 0.026 * S, tailLength: 0.14 * S
        });
        const hoodMesh = markNamedPart(makeMesh('sniper_recon_hood', hoodGeo, matCloth));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();
    } else if (headgearStyle === 'tactical_helm') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'combat_helm', faceOpenHalfWDeg: 56, chinGuard: false,
            expand: 1.10, crownExpand: 1.12, browOverhang: 0.018 * S
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('sniper_tactical_helm', helmGeo, matMetal));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorPivotLocal = [0, 0.04 * S, 0.02 * S];
        const visorPivot = mountPivotAtLocal(
            'visor_pivot', trunk.headPivot,
            [visorPivotLocal[0], L.headH * 0.46 + visorPivotLocal[1], visorPivotLocal[2]],
            { role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] } }
        );
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });
        const visorGeo = makeHelmetVisor(L.headH, {
            ...helmCfg, visorStyle: 'combat_goggle', pivotOrigin: visorPivotLocal
        });
        visorOffset.add(markNamedPart(makeMesh('sniper_goggle_visor', visorGeo, matOpticGlass)));
        visorGeo.dispose();

        const railPt = evalVinylHeadPoint(L.headH, -88, 12, 0.028 * S);
        const railGeo = makeRoundedBox(0.022 * S, 0.042 * S, 0.11 * S, 0.005 * S, 2, 2.4);
        const sideRail = makeMesh('helm_side_rail_r', railGeo, matBrass, false);
        sideRail.position.set(railPt[0], L.headH * 0.46 + railPt[1], railPt[2]);
        trunk.headPivot.add(sideRail);
        railGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { hasAhoge: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const beretGeo = makeLatheProfile([
            [0, 0], [L.headRx * 0.94, 0], [L.headRx * 1.14, 0.042 * S],
            [L.headRx * 0.96, 0.095 * S], [L.headRx * 0.42, 0.118 * S], [0, 0.122 * S]
        ], 22);
        const beretMesh = markNamedPart(makeMesh('sniper_scout_beret', beretGeo, matCloth));
        beretMesh.position.set(0.018 * S, L.headH * 0.80, -0.012 * S);
        beretMesh.rotation.set(-0.14, 0, -0.22);
        trunk.headPivot.add(beretMesh);
        beretGeo.dispose();

        const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.042 * S, 0.014 * S, 0.005 * S, 2, 2.6), 0.15);
        const crest = makeMesh('beret_insignia', crestGeo, matBrass, false);
        crest.position.set(-0.072 * S, L.headH * 0.85, L.headRz * 0.86);
        crest.rotation.set(-0.14, -0.32, -0.12);
        trunk.headPivot.add(crest);
        crestGeo.dispose();
    }

    if (headgearStyle !== 'tactical_helm') {
        const earAnchor = evalVinylHeadPoint(L.headH, -88, 2, 0.022 * S);
        const opticPivot = mountPivotAtLocal(
            'optic_pivot', trunk.headPivot,
            [earAnchor[0], L.headH * 0.46 + earAnchor[1], earAnchor[2]],
            { role: 'optic_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 10] } }
        );
        const opticOffset = makeOffsetGroup(opticPivot, 'optic_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

        const eyePt = evalVinylHeadPoint(L.headH, -22, -4, 0.042 * S);
        const relEye = [eyePt[0] - earAnchor[0], eyePt[1] - earAnchor[1], eyePt[2] - earAnchor[2]];
        const armTubeGeo = makeTaperedTube([
            [0, 0, 0],
            [-0.016 * S, 0.004 * S, relEye[2] * 0.65],
            [relEye[0] - 0.024 * S, relEye[1], relEye[2] - 0.010 * S],
            [relEye[0], relEye[1], relEye[2]]
        ], [0.012 * S, 0.010 * S, 0.009 * S, 0.009 * S], 12, 8);
        opticOffset.add(makeMesh('monocular_boom_arm', armTubeGeo, matMetal, false));
        armTubeGeo.dispose();

        const rLens = 0.032 * S;
        const barrelGeo = makeLatheProfile([
            [0, -0.024 * S], [rLens * 0.92, -0.024 * S], [rLens * 1.10, 0.012 * S],
            [rLens * 1.02, 0.028 * S], [rLens * 0.80, 0.028 * S], [0, 0.022 * S]
        ], 16);
        const lensBarrel = markNamedPart(makeMesh('monocular_optic_housing', barrelGeo, matMetal));
        lensBarrel.rotation.x = Math.PI * 0.5;
        lensBarrel.position.set(relEye[0], relEye[1], relEye[2]);
        opticOffset.add(lensBarrel);
        barrelGeo.dispose();

        const lensCoreGeo = new THREE.CylinderGeometry(rLens * 0.72, rLens * 0.72, 0.010 * S, 14);
        const lensCore = makeMesh('monocular_optic_lens', lensCoreGeo, matOpticCore, false);
        lensCore.rotation.x = Math.PI * 0.5;
        lensCore.position.set(relEye[0], relEye[1], relEye[2] + 0.026 * S);
        opticOffset.add(lensCore);
        lensCoreGeo.dispose();
    }

    const limScale = roleProfile.limitsScale || 1.25;
    let legRRef = null;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCloth, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`tactical_bracer_${side}`, cuffGeo, matLeather));
        cuffGeo.dispose();

        if (side === 'l') {
            const wristHudGeo = makeRoundedBox(0.036 * S, 0.052 * S, 0.016 * S, 0.005 * S, 2, 2.5);
            const wristHud = makeMesh('wrist_ballistic_calc_l', wristHudGeo, matMetal, false);
            wristHud.position.set(0.042 * S, -L.lowerArmLen * 0.52, 0.018 * S);
            wristHud.rotation.y = 1.1;
            arm.lowerAttachFrame.add(wristHud);
            wristHudGeo.dispose();

            const hudLedGeo = makeRoundedBox(0.022 * S, 0.030 * S, 0.008 * S, 0.002 * S, 2, 2.4);
            const hudLed = makeMesh('wrist_ballistic_screen_l', hudLedGeo, matOpticCore, false);
            hudLed.position.set(0.048 * S, -L.lowerArmLen * 0.52, 0.022 * S);
            hudLed.rotation.y = 1.1;
            arm.lowerAttachFrame.add(hudLed);
            hudLedGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_ranged', 'weapon_melee', 'tool'] : ['weapon_ranged', 'tool', 'shield'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`, trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.034 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.115 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.128 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.128 * S), { oval: 0.74 }),
                0.12
            );
            const pMesh = makeMesh(`sniper_pauldron_${side}`, pGeo, side === 'r' && pauldronsTier === 3 ? matLeather : matMetal);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier === 3) {
                const trimGeo = makeRoundedBox(pW * 0.72, 0.018 * S, 0.095 * S, 0.005 * S, 2, 2.4);
                const trim = makeMesh(`pauldron_recoil_rib_${side}`, trimGeo, matBrass, false);
                trim.position.set(sgn * (pW * 0.34), 0.040 * S, 0);
                trim.rotation.z = -sgn * 0.42;
                pPivot.add(trim);
                trimGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matCloth, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const upperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-Math.round(38 * limScale), Math.round(38 * limScale)], z: side === 'l' ? [-10, 35] : [-35, 10] }
        };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        if (side === 'r') legRRef = leg;

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.082 * S, 0.018 * S, 8.0, 4.5, { oval: 0.78 }), 0.10);
        const kneePad = makeMesh(`tactical_kneepad_${side}`, kneeGeo, matMetal);
        kneePad.position.set(0, -0.022 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        if (side === 'r') {
            const holsterGeo = makeRoundedBox(0.044 * S, 0.125 * S, 0.064 * S, 0.010 * S, 2, 2.4);
            const holster = markNamedPart(makeMesh('thigh_sidearm_holster_r', holsterGeo, matLeather));
            holster.position.set(-0.070 * S, -L.upperLegLen * 0.48, 0.008 * S);
            leg.upperAttachFrame.add(holster);
            holsterGeo.dispose();

            const thighStrapGeo = makeConformedLimbCuff(leg, {
                segment: 'upper', yStartFrac: 0.36, yEndFrac: 0.60, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
            });
            leg.upperAttachFrame.add(makeMesh('thigh_holster_strap_r', thighStrapGeo, matMetal, false));
            thighStrapGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matMetal, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    buildHumanoidScarf(torsoSpec, trunk, matScarf, {
        scale: S, side: 'l', cowlYFrac: 0.92, tailLen: 0.34 * S, tasselMat: matBrass
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.52 + L.packD)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    if (legRRef) {
        addSocket('thigh_holster_r', legRRef.upperBone, [-0.088 * S, -L.upperLegLen * 0.48, 0.008 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_ranged', 'weapon_melee']
        });
    }
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.095 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.82, trunk.toUpperTorsoY(L.shoulderLocalY + 0.06 * S), -0.02 * S], [0, 0, 0], {
        accepts: ['weapon_ranged', 'tool']
    });

    addAutoCollider(animGroup, { name: 'col_sniper_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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