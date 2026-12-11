// Asset: tactical_soldier | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid (vinyl_chibi 1.75m)
// Tactical infantry soldier with plate carrier, asymmetric comms/holster gear, and swappable headgear.

export const meta = {
    id: 'tactical_soldier',
    name: 'Tactical Infantry Soldier',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'soldier', 'military', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_infantry', options: ['olive_infantry', 'desert_ranger', 'urban_commando'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.90, max: 1.22, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'combat_helmet', options: ['combat_helmet', 'tactical_visor', 'beret_comms'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Infantry', values: { colorway: 'olive_infantry', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'combat_helmet', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Recon', values: { colorway: 'desert_ranger', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'beret_comms', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Assault', values: { colorway: 'urban_commando', accentColor: '', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'tactical_visor', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Ops', values: { colorway: 'urban_commando', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'tactical_visor', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Commander', values: { colorway: 'desert_ranger', accentColor: '#FF9E2C', buildWidth: 1.02, pauldronsTier: 2, headgearStyle: 'beret_comms', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_assault_rifle', 'military_field_backpack', 'combat_supply_crate', 'armored_recon_jeep'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, makeOffsetGroup, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_infantry', 'desert_ranger', 'urban_commando'], 'olive_infantry');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.22, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['combat_helmet', 'tactical_visor', 'beret_comms'], 'combat_helmet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        olive_infantry: {
            uniform: '#4B5D43', armor: '#3B4837', webbing: '#4C3D2E', metal: '#555E68',
            brass: '#D4A24C', skin: '#F2C3A3', hair: '#2E2622', beret: '#7A2E35',
            visor: '#263445', led: '#39E58C'
        },
        desert_ranger: {
            uniform: '#C4A87C', armor: '#8F7A5B', webbing: '#5D4632', metal: '#5E646C',
            brass: '#D4A24C', skin: '#ECC09E', hair: '#3B2C24', beret: '#8E4332',
            visor: '#3C352E', led: '#FF9E2C'
        },
        urban_commando: {
            uniform: '#3E4652', armor: '#2A303A', webbing: '#232830', metal: '#6E7A88',
            brass: '#B8C4D0', skin: '#F0C5A8', hair: '#252932', beret: '#2B4C7E',
            visor: '#1E2C3E', led: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.olive_infantry;
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.245 * S,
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
        soleH: 0.046 * S,
        rEye: 0.064 * 0.42 * S,
        rNeck: 0.058 * S
    });

    const matSkin = makeMat('mat_soldier_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matUniform = makeMat('mat_soldier_uniform', 'cloth_accent', { color: pal.uniform, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matArmor = makeMat('mat_soldier_armor', 'primary_surface', { color: pal.armor, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines' });
    const matWebbing = makeMat('mat_soldier_webbing', 'secondary_trim', { color: pal.webbing, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_soldier_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_soldier_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matHair = makeMat('mat_soldier_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matBeret = makeMat('mat_soldier_beret', 'cloth_accent', { color: pal.beret, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matVisor = makeMat('mat_soldier_visor', 'glass_clear', { color: pal.visor, roughness: 0.10, metalness: 0.35, hdrMetalness: 0.65, hdrClearcoat: 0.85 });
    const matLed = makeMat('mat_soldier_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.10,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const patchDecalMat = makeCanvasDecal('decal_unit_patch', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#242A24';
        ctx.fillRect(w * 0.08, h * 0.10, w * 0.84, h * 0.80);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.04;
        ctx.strokeRect(w * 0.10, h * 0.12, w * 0.80, h * 0.76);
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.moveTo(w * 0.24, h * 0.62);
        ctx.lineTo(w * 0.50, h * 0.30);
        ctx.lineTo(w * 0.76, h * 0.62);
        ctx.lineTo(w * 0.65, h * 0.62);
        ctx.lineTo(w * 0.50, h * 0.43);
        ctx.lineTo(w * 0.35, h * 0.62);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#E6EEF5';
        ctx.font = `bold ${Math.round(h * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('ALPHA-01', w * 0.50, h * 0.82, w * 0.72);
    }, { size: 256, roughness: 0.72, metalness: 0.05 });

    const gpsDecalMat = makeCanvasDecal('decal_wrist_gps', (ctx, w, h) => {
        ctx.fillStyle = '#111A22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = ledHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.46, w * 0.24, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = ledHex;
        ctx.beginPath();
        ctx.arc(w * 0.58, h * 0.38, w * 0.05, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = `bold ${Math.round(h * 0.16)}px monospace`;
        ctx.textAlign = 'center';
        ctx.fillText('N 03.14', w * 0.5, h * 0.86, w * 0.80);
    }, {
        size: 256, transparent: false, roughness: 0.18, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_infantry;
        const g = rHex(applied.accentColor, p.led);
        if (matByName.mat_soldier_uniform) matByName.mat_soldier_uniform.color.set(p.uniform);
        if (matByName.mat_soldier_armor) matByName.mat_soldier_armor.color.set(p.armor);
        if (matByName.mat_soldier_webbing) matByName.mat_soldier_webbing.color.set(p.webbing);
        if (matByName.mat_soldier_metal) matByName.mat_soldier_metal.color.set(p.metal);
        if (matByName.mat_soldier_brass) matByName.mat_soldier_brass.color.set(p.brass);
        if (matByName.mat_soldier_beret) matByName.mat_soldier_beret.color.set(p.beret);
        if (matByName.mat_soldier_visor) matByName.mat_soldier_visor.color.set(p.visor);
        if (matByName.mat_soldier_led) {
            matByName.mat_soldier_led.color.set(g);
            setDayEmissive(matByName.mat_soldier_led, g, 0.25);
            setNightEmissive(matByName.mat_soldier_led, g, 1.45);
        }
        if (matByName.decal_wrist_gps) {
            setDayEmissive(matByName.decal_wrist_gps, g, 0.22);
            setNightEmissive(matByName.decal_wrist_gps, g, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matUniform);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('soldier_torso', torsoSpec.makeTorsoGeo(), matWebbing));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.020 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('soldier_bdu_tunic', tunicGeo, matUniform)));
    tunicGeo.dispose();

    const vestGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.36, L.torsoH * 0.92, { isArmorPlate: true, clearance: 0.010 * S, thickness: 0.022 * S });
    const vestMesh = markNamedPart(makeMesh('tactical_plate_carrier', vestGeo, matArmor));
    vestMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(vestMesh);
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('tactical_duty_belt', beltGeo, matWebbing)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleMesh = makeMesh('duty_belt_buckle', makeRoundedBox(0.062 * S, 0.050 * S, 0.022 * S, 0.008 * S, 2, 2.5), matBrass, false);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);

    const chestPanelPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.76, 0, 0.005 * S);
    const chestPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.088 * S, 0.024 * S, 0.008 * S, 2, 2.5), 0.10);
    const chestPanel = makeMesh('chest_rig_panel', chestPanelGeo, matArmor);
    chestPanel.position.set(chestPanelPos[0], trunk.toUpperTorsoY(chestPanelPos[1]), chestPanelPos[2]);
    trunk.upperTorsoHost.add(chestPanel);
    chestPanelGeo.dispose();
    mountSurfaceDecal('chest_unit_patch_decal', chestPanel, patchDecalMat, [0.095 * S, 0.056 * S], { face: '+z', surfaceOffset: 0.0045 });

    for (const [idx, ang] of [-0.34, 0, 0.34].entries()) {
        const pPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.46, ang, 0.012 * S);
        const pouchGeo = makeRoundedBox(0.054 * S, 0.082 * S, 0.036 * S, 0.010 * S, 2, 2.4);
        const pouch = makeMesh(`chest_mag_pouch_${idx + 1}`, pouchGeo, matWebbing);
        pouch.position.set(pPos[0], trunk.toUpperTorsoY(pPos[1]), pPos[2]);
        pouch.rotation.y = ang;
        trunk.upperTorsoHost.add(pouch);
        pouchGeo.dispose();

        const flapGeo = makeRoundedBox(0.056 * S, 0.022 * S, 0.040 * S, 0.006 * S, 2, 2.4);
        const flap = makeMesh(`chest_mag_flap_${idx + 1}`, flapGeo, matArmor, false);
        flap.position.set(0, 0.034 * S, 0.003 * S);
        pouch.add(flap);
        flapGeo.dispose();
    }

    const radioPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, 0.72, 0.014 * S);
    const radioGeo = makeRoundedBox(0.052 * S, 0.095 * S, 0.038 * S, 0.009 * S, 2, 2.5);
    const radioUnit = markNamedPart(makeMesh('tactical_chest_radio', radioGeo, matMetal));
    radioUnit.position.set(radioPos[0], trunk.toUpperTorsoY(radioPos[1]), radioPos[2]);
    radioUnit.rotation.y = 0.72;
    trunk.upperTorsoHost.add(radioUnit);
    radioGeo.dispose();

    const radioLed = makeMesh('radio_status_led', makeRoundedBox(0.014 * S, 0.014 * S, 0.010 * S, 0.004 * S, 2, 2.4), matLed, false);
    radioLed.position.set(0.012 * S, 0.032 * S, 0.018 * S);
    radioUnit.add(radioLed);

    const antPts = [[0.014 * S, 0.040 * S, 0], [0.020 * S, 0.135 * S, -0.010 * S], [0.026 * S, 0.220 * S, -0.025 * S]];
    const antGeo = makeTaperedTube(antPts, [0.0065 * S, 0.0045 * S, 0.0035 * S], 8, 6);
    radioUnit.add(makeMesh('radio_whip_antenna', antGeo, matMetal, false));
    antGeo.dispose();

    const slingGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.shoulderHalfW * 0.62, L.torsoH * 0.90, 0.05 * S],
        [-L.torsoW * 0.42, 0.09 * S, 0.05 * S],
        { mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.038 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    const slingMesh = makeMesh('tactical_cross_strap', slingGeo, matWebbing);
    trunk.torsoPivot.add(slingMesh);
    slingGeo.dispose();

    const pouchLeftPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 1.18, 0.016 * S);
    const pouchL = makeMesh('belt_medkit_pouch_l', makeRoundedBox(0.072 * S, 0.088 * S, 0.048 * S, 0.012 * S, 2, 2.4), matArmor);
    pouchL.position.set(pouchLeftPos[0], pouchLeftPos[1], pouchLeftPos[2]);
    pouchL.rotation.y = 1.18;
    trunk.torsoPivot.add(pouchL);

    const pouchRightPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -1.18, 0.016 * S);
    const canteenGeo = makeLatheProfile([
        [0, -0.042 * S], [0.028 * S, -0.042 * S], [0.034 * S, -0.020 * S],
        [0.034 * S, 0.028 * S], [0.014 * S, 0.042 * S], [0.016 * S, 0.054 * S], [0, 0.054 * S]
    ], 12);
    const canteen = makeMesh('belt_canteen_r', canteenGeo, matWebbing);
    canteen.position.set(pouchRightPos[0], pouchRightPos[1], pouchRightPos[2]);
    trunk.torsoPivot.add(canteen);
    canteenGeo.dispose();

    const backPackPos = torsoSpec.evalOuterSurfaceAt(0.14 * S, Math.PI, 0.030 * S);
    const buttPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.125 * S, 0.090 * S, 0.020 * S, 2, 2.4), 0.08);
    const buttPack = markNamedPart(makeMesh('rear_tactical_buttpack', buttPackGeo, matWebbing));
    buttPack.position.set(0, backPackPos[1], backPackPos[2] - 0.018 * S);
    trunk.torsoPivot.add(buttPack);
    buttPackGeo.dispose();

    for (const sgn of [-1, 1]) {
        const strap = makeMesh(`buttpack_strap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.130 * S, 0.096 * S, 0.005 * S, 2, 2.4), matArmor, false);
        strap.position.set(sgn * 0.062 * S, 0, 0);
        buttPack.add(strap);
    }

    const dorsalPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, Math.PI, 0.014 * S);
    const dorsalPlateGeo = makeRecessedPanel(0.18 * S, 0.18 * S, 0.034 * S, 0.022 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' });
    const dorsalPlate = markNamedPart(makeMesh('dorsal_armor_plate', dorsalPlateGeo, matArmor));
    dorsalPlate.position.set(0, trunk.toUpperTorsoY(dorsalPos[1]), dorsalPos[2] - 0.008 * S);
    trunk.upperTorsoHost.add(dorsalPlate);
    dorsalPlateGeo.dispose();

    const dorsalLed = makeMesh('dorsal_iff_beacon', makeRoundedBox(0.044 * S, 0.014 * S, 0.012 * S, 0.004 * S, 2, 2.4), matLed, false);
    dorsalLed.position.set(0, 0.060 * S, -0.016 * S);
    dorsalPlate.add(dorsalLed);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeck * 0.96, L.rNeck * 1.06, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        collarPts.push([Math.sin(a) * (L.rNeck + 0.016 * S), trunk.toUpperTorsoY(L.torsoH - 0.004 * S), Math.cos(a) * (L.rNeck + 0.016 * S)]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.018 * S, 16, 8, { closed: true, profile: 'd_trim' });
    trunk.upperTorsoHost.add(makeMesh('bdu_neck_collar', collarGeo, matUniform));
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('soldier_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: colorway === 'desert_ranger' ? '#4E7A4B' : '#3C6E91',
            highlightStyle: 'single', showLash: true, showEyelid: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: 'stoic_line'
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: headgearStyle !== 'beret_comms' });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'combat_helmet' || headgearStyle === 'tactical_visor') {
        const isArmoredVisor = headgearStyle === 'tactical_visor';
        const helmCfg = {
            style: 'combat_helm',
            expand: 1.08,
            crownExpand: 1.12,
            wallThick: 0.018 * S,
            faceOpenHalfWDeg: isArmoredVisor ? 58 : 56,
            faceTopElevDeg: 26,
            faceBotElevDeg: isArmoredVisor ? -28 : -20,
            chinGuard: isArmoredVisor,
            napeFlare: 0.012 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
        const helmMesh = markNamedPart(makeMesh('tactical_helmet_shell', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const pivotRel = [0, 0.04 * L.headH, 0.02 * L.headH];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, L.headH * 0.46 + pivotRel[1], pivotRel[2]], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-72, 0] }
        });
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [0, 0, 0] });
        const visorGeo = makeHelmetVisor(L.headH, {
            ...helmCfg,
            visorStyle: isArmoredVisor ? 'tactical_armored' : 'combat_goggle',
            pivotOrigin: pivotRel
        });
        visorOffset.add(markNamedPart(makeMesh('helmet_tactical_visor', visorGeo, matVisor)));
        visorGeo.dispose();

        const nvgBracket = makeMesh('helmet_nvg_mount', makeRoundedBox(0.056 * S, 0.046 * S, 0.028 * S, 0.006 * S, 2, 2.4), matMetal);
        nvgBracket.position.set(0, L.headH * 0.77, L.headRz * 1.07);
        nvgBracket.rotation.x = -0.25;
        trunk.headPivot.add(nvgBracket);

        const nvgLed = makeMesh('helmet_nvg_sensor', makeRoundedBox(0.016 * S, 0.012 * S, 0.012 * S, 0.003 * S, 2, 2.4), matLed, false);
        nvgLed.position.set(0, 0, 0.014 * S);
        nvgBracket.add(nvgLed);

        for (const sgn of [-1, 1]) {
            const rail = makeMesh(`helmet_arc_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.036 * S, 0.135 * S, 0.005 * S, 2, 2.4), matWebbing, false);
            rail.position.set(sgn * (L.headRx * 1.11), L.headH * 0.54, 0.01 * S);
            trunk.headPivot.add(rail);
        }

        const micPts = [[L.headRx * 1.08, L.headH * 0.44, 0.02 * S], [L.headRx * 0.85, L.headH * 0.34, 0.14 * S], [L.headRx * 0.32, L.headH * 0.31, L.headRz * 1.06]];
        const micGeo = makeTaperedTube(micPts, 0.0065 * S, 10, 6);
        trunk.headPivot.add(makeMesh('helmet_comms_mic', micGeo, matMetal, false));
        micGeo.dispose();
    } else {
        const beretGeo = makeLatheProfile([
            [0, -0.010 * S], [L.headRx * 0.96, -0.010 * S], [L.headRx * 1.14, 0.035 * S],
            [L.headRx * 1.08, 0.095 * S], [L.headRx * 0.65, 0.125 * S], [0, 0.130 * S]
        ], 18, [1.06, 1.0, 1.04]);
        const beretMesh = markNamedPart(makeMesh('military_beret', beretGeo, matBeret));
        beretMesh.position.set(0.020 * S, L.headH * 0.80, -0.005 * S);
        beretMesh.rotation.set(-0.08, 0, -0.22);
        trunk.headPivot.add(beretMesh);
        beretGeo.dispose();

        const flashBadge = makeMesh('beret_unit_flash', makeRoundedBox(0.036 * S, 0.044 * S, 0.012 * S, 0.005 * S, 2, 2.5), matBrass, false);
        flashBadge.position.set(-0.048 * S, 0.034 * S, L.headRz * 1.02);
        beretMesh.add(flashBadge);

        const bandPts = [];
        for (let i = 0; i <= 10; i++) {
            const a = -Math.PI * 0.48 + (i / 10) * Math.PI * 0.96;
            bandPts.push([Math.sin(a) * (L.headRx * 1.10), L.headH * 0.48 + Math.cos(a) * (L.headH * 0.49), -0.015 * S]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.011 * S, 12, 6, { profile: 'strap' });
        trunk.headPivot.add(makeMesh('comms_headset_band', bandGeo, matWebbing));
        bandGeo.dispose();

        for (const sgn of [-1, 1]) {
            const rCup = 0.048 * S;
            const cup = makeMesh(`comms_earcup_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, rCup * 1.9, rCup * 1.6, 0.012 * S, 2, 2.4), matArmor);
            cup.position.set(sgn * (L.headRx * 1.07), L.headH * 0.45, -0.010 * S);
            trunk.headPivot.add(cup);
        }
        const micPts = [[L.headRx * 1.08, L.headH * 0.42, 0.01 * S], [L.headRx * 0.84, L.headH * 0.33, 0.14 * S], [L.headRx * 0.30, L.headH * 0.30, L.headRz * 1.05]];
        const micGeo = makeTaperedTube(micPts, 0.006 * S, 10, 6);
        trunk.headPivot.add(makeMesh('comms_boom_mic', micGeo, matMetal, false));
        micGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matUniform, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.043 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveCuffGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.42, yEndFrac: 0.82, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`sleeve_pocket_${side}`, sleeveCuffGeo, matArmor));
        sleeveCuffGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.86, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`tactical_bracer_${side}`, bracerGeo, matWebbing));
        bracerGeo.dispose();

        const elbowPad = makeMesh(`elbow_pad_${side}`, makeRoundedBox(0.062 * S, 0.068 * S, 0.030 * S, 0.012 * S, 2, 2.5), matArmor, false);
        elbowPad.position.set(0, -0.012 * S, -0.048 * S);
        arm.lowerAttachFrame.add(elbowPad);

        if (side === 'l') {
            const gpsHousing = makeMesh('wrist_gps_housing', makeRoundedBox(0.054 * S, 0.062 * S, 0.022 * S, 0.006 * S, 2, 2.5), matMetal, false);
            gpsHousing.position.set(0.048 * S, -L.lowerArmLen * 0.62, 0.010 * S);
            gpsHousing.rotation.y = Math.PI * 0.5;
            arm.lowerAttachFrame.add(gpsHousing);
            mountSurfaceDecal('wrist_gps_screen', gpsHousing, gpsDecalMat, [0.042 * S, 0.048 * S], { face: '+z', surfaceOffset: 0.0045 });
        }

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
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-8, 40] } : { z: [-40, 8] }
                }
            );
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.135 * S * (0.90 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`shoulder_pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const capGeo = makeRoundedBox(pW * 0.65, 0.026 * S, pH * 0.72, 0.008 * S, 2, 2.4);
                const capMesh = makeMesh(`pauldron_reinforce_${side}`, capGeo, matMetal, false);
                capMesh.position.set(sgn * (pW * 0.30), 0.044 * S, 0);
                capMesh.rotation.z = -sgn * 0.38;
                pPivot.add(capMesh);
                capGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matUniform, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.049 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const legLimitsScale = pauldronsTier >= 3 ? 0.75 : 1.0;
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-40 * legLimitsScale, 40 * legLimitsScale], y: [-20, 20], z: [-25, 25] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneePad = makeMesh(`tactical_knee_pad_${side}`, makeRoundedBox(0.086 * S, 0.092 * S, 0.034 * S, 0.015 * S, 2, 2.4), matArmor);
        kneePad.position.set(0, -0.010 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneePad);

        if (side === 'r') {
            const holster = markNamedPart(makeMesh('thigh_drop_holster_r', makeRoundedBox(0.050 * S, 0.130 * S, 0.078 * S, 0.012 * S, 2, 2.4), matWebbing));
            holster.position.set(-0.072 * S, -L.upperLegLen * 0.48, 0.008 * S);
            leg.upperAttachFrame.add(holster);

            const strapGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.36, yEndFrac: 0.56, clearance: 0.013 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
            leg.upperAttachFrame.add(makeMesh('thigh_holster_strap_r', strapGeo, matWebbing, false));
            strapGeo.dispose();
        } else {
            const cargoPocket = makeMesh('thigh_cargo_pocket_l', makeRoundedBox(0.036 * S, 0.115 * S, 0.088 * S, 0.010 * S, 2, 2.4), matUniform);
            cargoPocket.position.set(0.068 * S, -L.upperLegLen * 0.50, 0);
            leg.upperAttachFrame.add(cargoPocket);
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matWebbing, sole: matHair, hardware: matMetal }, { leg, soleH: L.soleH, scale: S });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-L.torsoW * 0.56, 0.02 * S, 0.01 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['weapon_ranged', 'tool']
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.72, trunk.toUpperTorsoY(L.torsoH * 0.92), -0.02 * S], [0, 0, 0], {
        accepts: ['weapon_ranged', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_soldier_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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