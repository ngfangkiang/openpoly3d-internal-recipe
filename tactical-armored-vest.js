// Asset: tactical_armored_vest | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Role: Modular Ballistic Plate Carrier with Articulated Admin Flap, Shoulder Guards & Slide Breach Pack

export const meta = {
    id: 'tactical_armored_vest',
    name: 'Tactical Armored Vest',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_torso', 'ballistic_protection', 'modular_pouches'],
    sceneTags: ['tactical', 'armor', 'vest', 'plate_carrier', 'wearable', 'scifi_trooper', 'military'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'urban_swat', 'desert_tan', 'cyber_specops'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        hasShoulderGuards: { type: 'boolean', group: 'structure', default: true },
        hasBackPackModule: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Plate Carrier', values: { colorway: 'ranger_olive', pauldronsTier: 2, hasShoulderGuards: true, hasBackPackModule: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slick Recon Carrier', values: { colorway: 'urban_swat', pauldronsTier: 1, hasShoulderGuards: false, hasBackPackModule: false, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Juggernaut Rig', values: { colorway: 'desert_tan', pauldronsTier: 3, hasShoulderGuards: true, hasBackPackModule: true, openAmount: 0.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Open Kit', values: { colorway: 'cyber_specops', pauldronsTier: 2, hasShoulderGuards: true, hasBackPackModule: true, openAmount: 0.8, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Scout Breacher Rig', values: { colorway: 'desert_tan', pauldronsTier: 1, hasShoulderGuards: false, hasBackPackModule: true, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_ballistic_helmet', 'tactical_nvg_goggles', 'tactical_assault_pack', 'tactical_combat_knife'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeCurvedPatch, makeTaperedTube, makeFaceted,
        createHumanoidTorsoSpec, makeConformedGarmentShell, inferEquipmentRoleProfile, evalWearableClearance,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'urban_swat', 'desert_tan', 'cyber_specops'], 'ranger_olive');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const hasShoulderGuards = options.hasShoulderGuards !== undefined ? Boolean(options.hasShoulderGuards) : true;
    const hasBackPackModule = options.hasBackPackModule !== undefined ? Boolean(options.hasBackPackModule) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, hasShoulderGuards, hasBackPackModule, openAmount, nightMode, scale: S });

    const PALETTES = {
        ranger_olive: { cordura: '#4A5742', plate: '#3A4335', webbing: '#635A46', metal: '#4B535D', polymer: '#2E333B', emissive: '#FF9E2C' },
        urban_swat: { cordura: '#343B44', plate: '#252A32', webbing: '#474F5A', metal: '#8C99A8', polymer: '#1F2329', emissive: '#00E5FF' },
        desert_tan: { cordura: '#B59B72', plate: '#8D7755', webbing: '#735E42', metal: '#5C544B', polymer: '#463E35', emissive: '#FF9E2C' },
        cyber_specops: { cordura: '#2D3542', plate: '#3F4B5E', webbing: '#1F2530', metal: '#B8C4D0', polymer: '#1C222B', emissive: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const torsoH = 0.56 * S;
    const buildW = roleProfile.hostBuildWidth * (0.94 + pauldronsTier * 0.06);
    const torsoSpec = createHumanoidTorsoSpec({ torsoH, buildWidth: buildW, waistTuck: 0.86, hipFlare: 1.04 });
    const midSlice = torsoSpec.evalAtY(torsoH * 0.56);
    const lowSlice = torsoSpec.evalAtY(torsoH * 0.24);
    const topSlice = torsoSpec.evalAtY(torsoH * 0.86);

    const L = strictLayout({
        S,
        torsoH,
        yOffset: -torsoH * 0.5,
        chestRx: midSlice.rx,
        chestRz: midSlice.rz,
        waistRx: lowSlice.rx,
        waistRz: lowSlice.rz,
        shoulderHalfW: Math.max(topSlice.rx + 0.025 * S, (clr.torsoHalfW || 0.20) * S * 0.92),
        plateW: midSlice.rx * 1.56,
        plateH: torsoH * 0.66,
        plateD: 0.036 * S,
        frontPlateZ: midSlice.rz + 0.034 * S,
        rearPlateZ: -(midSlice.rz + 0.034 * S),
        pauldronScale: 0.86 + pauldronsTier * 0.14,
        flapMaxOpenRad: -1.45,
        slideMaxY: 0.085 * S,
        rStrobe: 0.015 * S,
        rChem: 0.009 * S,
        rAntenna: 0.0055 * S
    });

    const matCordura = makeMat('mat_vest_cordura', 'primary_surface', {
        color: pal.cordura, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matPlate = makeMat('mat_armor_plate', 'secondary_trim', {
        color: pal.plate, roughness: 0.56, metalness: 0.08, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matWebbing = makeMat('mat_webbing_strap', 'cloth_accent', {
        color: pal.webbing, roughness: 0.78, metalness: 0.03, microKind: 'cloth'
    });
    const matMetal = makeMat('mat_hardware_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matPolymer = makeMat('mat_polymer_dark', 'secondary_trim', {
        color: pal.polymer, roughness: 0.44, metalness: 0.06, microKind: 'knurled_grip'
    });
    const matEmissive = makeMat('mat_iff_emissive', 'emissive_core', {
        color: pal.emissive, roughness: 0.14, metalness: 0.10,
        emissive: pal.emissive, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.emissive, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.emissive, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('mat_patch_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#232830';
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.moveTo(78, 52);
        ctx.lineTo(118, 76);
        ctx.lineTo(108, 154);
        ctx.lineTo(78, 184);
        ctx.lineTo(48, 154);
        ctx.lineTo(38, 76);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#232830';
        ctx.beginPath();
        ctx.moveTo(78, 78);
        ctx.lineTo(96, 134);
        ctx.lineTo(60, 134);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('AEGIS-04', 148, 102, w - 178);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('TACTICAL DIV // O+', 148, 162, w - 178);
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.04, transparent: true });

    const matIfakDecal = makeCanvasDecal('mat_ifak_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#242930';
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 10;
        ctx.fillRect(14, 14, w - 28, h - 28);
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(w * 0.41, h * 0.22, w * 0.18, h * 0.56);
        ctx.fillRect(w * 0.22, h * 0.41, w * 0.56, h * 0.18);
    }, { width: 256, height: 256, roughness: 0.70, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        if (matByName.mat_vest_cordura) matByName.mat_vest_cordura.color.set(p.cordura);
        if (matByName.mat_armor_plate) matByName.mat_armor_plate.color.set(p.plate);
        if (matByName.mat_webbing_strap) matByName.mat_webbing_strap.color.set(p.webbing);
        if (matByName.mat_hardware_metal) matByName.mat_hardware_metal.color.set(p.metal);
        if (matByName.mat_polymer_dark) matByName.mat_polymer_dark.color.set(p.polymer);
        if (matByName.mat_iff_emissive) {
            matByName.mat_iff_emissive.color.set(p.emissive);
            setDayEmissive(matByName.mat_iff_emissive, p.emissive, 0.22);
            setNightEmissive(matByName.mat_iff_emissive, p.emissive, 1.55);
        }
    });

    const vestRoot = makeGroup('vest_body_group');
    animGroup.add(vestRoot);

    const shellGroup = makeGroup('vest_conformed_shells');
    shellGroup.position.set(0, L.yOffset, 0);
    vestRoot.add(shellGroup);

    const carrierBase = markNamedPart(makeMesh(
        'vest_carrier_base',
        makeConformedGarmentShell(torsoSpec, 0.05 * L.torsoH, 0.90 * L.torsoH, {
            clearance: 0.014 * S, thickness: 0.022 * S, segY: 12, segA: 24, isArmorPlate: false
        }),
        matCordura
    ));
    const cummerbund = markNamedPart(makeMesh(
        'vest_cummerbund_belt',
        makeConformedGarmentShell(torsoSpec, 0.09 * L.torsoH, 0.35 * L.torsoH, {
            clearance: 0.012 * S, thickness: 0.020 * S, segY: 6, segA: 24, overOuterGarment: true, isTrimBand: true
        }),
        matWebbing
    ));
    shellGroup.add(carrierBase, cummerbund);

    const sapiPts = [
        [-L.plateW * 0.48, -L.plateH * 0.48],
        [L.plateW * 0.48, -L.plateH * 0.48],
        [L.plateW * 0.50, L.plateH * 0.14],
        [L.plateW * 0.30, L.plateH * 0.48],
        [-L.plateW * 0.30, L.plateH * 0.48],
        [-L.plateW * 0.50, L.plateH * 0.14]
    ];
    const sapiGeoF = makeBeveledExtrude(sapiPts, L.plateD, 0.010 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2 });
    const frontPlate = markNamedPart(makeMesh('plate_front_sapi', sapiGeoF, matPlate));
    frontPlate.position.set(0, 0.02 * S, L.frontPlateZ);
    vestRoot.add(frontPlate);

    const frontSternumRecess = makeMesh(
        'plate_front_sternum_recess',
        makeRecessedPanel(L.plateW * 0.68, L.plateH * 0.30, 0.020 * S, 0.014 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' }),
        matCordura
    );
    frontSternumRecess.position.set(0, 0.11 * S, L.frontPlateZ + L.plateD * 0.5 + 0.006 * S);
    vestRoot.add(frontSternumRecess);

    const sapiGeoB = makeBeveledExtrude(sapiPts, L.plateD, 0.010 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2 });
    const rearPlate = markNamedPart(makeMesh('plate_rear_sapi', sapiGeoB, matPlate));
    rearPlate.position.set(0, 0.02 * S, L.rearPlateZ);
    vestRoot.add(rearPlate);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * L.shoulderHalfW * 0.64;
        const strapPts = [
            [sx, 0.16 * S, L.frontPlateZ - 0.008 * S],
            [sx * 1.06, 0.26 * S, L.frontPlateZ * 0.52],
            [sx * 1.08, 0.295 * S, 0],
            [sx * 1.06, 0.26 * S, L.rearPlateZ * 0.52],
            [sx, 0.16 * S, L.rearPlateZ + 0.008 * S]
        ];
        const strapMesh = makeMesh(
            `shoulder_strap_${tag}`,
            makeTaperedTube(strapPts, 0.028 * S, 16, 8, { profile: 'strap', aspect: 0.36, normalHint: [0, 1, 0] }),
            matWebbing
        );
        const padMesh = makeMesh(
            `shoulder_pad_${tag}`,
            makeRoundedBox(0.088 * S, 0.028 * S, 0.155 * S, 0.010 * S, 2, 2.5),
            matCordura
        );
        padMesh.position.set(sx * 1.08, 0.298 * S, 0);
        const buckle = makeMesh(
            `shoulder_qr_buckle_${tag}`,
            makeRoundedBox(0.056 * S, 0.044 * S, 0.022 * S, 0.007 * S, 2, 2.3),
            matPolymer
        );
        buckle.position.set(sx * 1.02, 0.205 * S, L.frontPlateZ + 0.012 * S);
        buckle.rotation.x = -0.32;
        const dRing = makeMesh(
            `shoulder_dring_${tag}`,
            new THREE.TorusGeometry(0.015 * S, 0.004 * S, 6, 12),
            matMetal
        );
        dRing.position.set(sx * 1.02, 0.165 * S, L.frontPlateZ + 0.018 * S);
        dRing.rotation.x = 0.25;
        vestRoot.add(strapMesh, padMesh, buckle, dRing);

        const collarSide = makeMesh(
            `collar_gorget_${tag}`,
            makeRoundedBox(0.036 * S, 0.068 * S, 0.125 * S, 0.012 * S, 2, 2.4),
            matPlate
        );
        collarSide.position.set(sgn * (L.chestRx * 0.54), 0.275 * S, -0.005 * S);
        collarSide.rotation.z = -sgn * 0.22;
        vestRoot.add(collarSide);

        const cumBuckle = makeMesh(
            `cummerbund_buckle_${tag}`,
            makeRoundedBox(0.046 * S, 0.052 * S, 0.024 * S, 0.006 * S, 2, 2.3),
            matMetal
        );
        cumBuckle.position.set(sgn * (L.waistRx + 0.028 * S), -0.145 * S, L.frontPlateZ * 0.58);
        cumBuckle.rotation.y = sgn * 0.52;
        vestRoot.add(cumBuckle);

        for (let r = 0; r < 3; r++) {
            const molleSide = makeMesh(
                `side_molle_${tag}_${r + 1}`,
                makeRoundedBox(0.018 * S, 0.018 * S, 0.125 * S, 0.004 * S, 2, 2.3),
                matWebbing
            );
            molleSide.position.set(sgn * (L.waistRx + 0.038 * S), (-0.19 + r * 0.042) * S, -0.01 * S);
            vestRoot.add(molleSide);
        }
        if (idx === 0) {
            const collarRear = makeMesh(
                'collar_gorget_rear',
                makeRoundedBox(L.chestRx * 1.08, 0.072 * S, 0.036 * S, 0.012 * S, 2, 2.4),
                matPlate
            );
            collarRear.position.set(0, 0.285 * S, L.rearPlateZ + 0.042 * S);
            collarRear.rotation.x = -0.18;
            vestRoot.add(collarRear);
        }
    }

    const magOffsetsX = [-0.088 * S, 0, 0.088 * S];
    for (const [mIdx, mx] of magOffsetsX.entries()) {
        const pouch = makeMesh(
            `front_mag_pouch_${mIdx + 1}`,
            makeRoundedBox(0.072 * S, 0.128 * S, 0.044 * S, 0.010 * S, 2, 2.4),
            matCordura
        );
        pouch.position.set(mx, -0.115 * S, L.frontPlateZ + L.plateD * 0.5 + 0.018 * S);
        const magTop = makeMesh(
            `front_mag_top_${mIdx + 1}`,
            makeRoundedBox(0.052 * S, 0.056 * S, 0.028 * S, 0.006 * S, 2, 2.3),
            matPolymer
        );
        magTop.position.set(mx, -0.038 * S, L.frontPlateZ + L.plateD * 0.5 + 0.020 * S);
        magTop.rotation.x = 0.08;
        const tab = makeMesh(
            `front_mag_pulltab_${mIdx + 1}`,
            makeRoundedBox(0.026 * S, 0.012 * S, 0.014 * S, 0.003 * S, 2, 2.2),
            matWebbing
        );
        tab.position.set(mx, -0.006 * S, L.frontPlateZ + L.plateD * 0.5 + 0.026 * S);
        const strapFront = makeMesh(
            `front_mag_molle_${mIdx + 1}`,
            makeRoundedBox(0.068 * S, 0.018 * S, 0.012 * S, 0.004 * S, 2, 2.2),
            matWebbing
        );
        strapFront.position.set(mx, -0.115 * S, L.frontPlateZ + L.plateD * 0.5 + 0.041 * S);
        vestRoot.add(pouch, magTop, tab, strapFront);
    }

    const flapHingeY = 0.172 * S;
    const flapHingeZ = L.frontPlateZ + L.plateD * 0.5 + 0.018 * S;
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', vestRoot, [0, flapHingeY, flapHingeZ], {
        role: 'pouch_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', { rot: [openAmount * L.flapMaxOpenRad, 0, 0] });
    const adminFlapMesh = markNamedPart(makeMesh(
        'admin_pouch_flap',
        makeRoundedBox(L.plateW * 0.64, 0.095 * S, 0.020 * S, 0.007 * S, 2, 2.4),
        matCordura
    ));
    adminFlapMesh.position.set(0, -0.048 * S, 0.006 * S);
    const flapLatch = makeMesh(
        'admin_pouch_latch',
        makeRoundedBox(0.034 * S, 0.022 * S, 0.012 * S, 0.004 * S, 2, 2.3),
        matPolymer
    );
    flapLatch.position.set(0, -0.092 * S, 0.015 * S);
    flapLidOffset.add(adminFlapMesh, flapLatch);
    mountSurfaceDecal('decal_unit_patch', adminFlapMesh, matPatchDecal, [L.plateW * 0.50, 0.068 * S], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: flapLidOffset
    });

    const pttBox = makeMesh('chest_ptt_radio_box', makeRoundedBox(0.044 * S, 0.062 * S, 0.026 * S, 0.007 * S, 2, 2.4), matPolymer);
    pttBox.position.set(L.plateW * 0.38, 0.055 * S, L.frontPlateZ + L.plateD * 0.5 + 0.012 * S);
    const pttButton = makeMesh('chest_ptt_button', new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.012 * S, 8), matMetal);
    pttButton.rotation.x = Math.PI * 0.5;
    pttButton.position.set(L.plateW * 0.38, 0.058 * S, L.frontPlateZ + L.plateD * 0.5 + 0.025 * S);
    const pttLed = makeMesh('chest_ptt_led', new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.008 * S, 8), matEmissive, false);
    pttLed.rotation.x = Math.PI * 0.5;
    pttLed.position.set(L.plateW * 0.38 + 0.012 * S, 0.075 * S, L.frontPlateZ + L.plateD * 0.5 + 0.024 * S);
    const commsCable = makeMesh(
        'chest_comms_cable',
        makeTaperedTube([
            [L.plateW * 0.38, 0.084 * S, L.frontPlateZ + L.plateD * 0.5 + 0.012 * S],
            [L.plateW * 0.42, 0.185 * S, L.frontPlateZ + 0.010 * S],
            [L.shoulderHalfW * 0.72, 0.308 * S, 0.01 * S],
            [L.shoulderHalfW * 0.68, 0.22 * S, L.rearPlateZ - 0.01 * S]
        ], 0.006 * S, 16, 6),
        matPolymer
    );
    vestRoot.add(pttBox, pttButton, pttLed, commsCable);

    const karabiner = makeMesh('chest_karabiner_r', new THREE.TorusGeometry(0.020 * S, 0.005 * S, 6, 12), matMetal);
    karabiner.position.set(-L.plateW * 0.37, 0.068 * S, L.frontPlateZ + L.plateD * 0.5 + 0.018 * S);
    karabiner.rotation.y = -0.35;
    const chemStick = makeMesh('chest_chemlight_r', new THREE.CylinderGeometry(L.rChem, L.rChem, 0.088 * S, 8), matEmissive, false);
    chemStick.position.set(-L.plateW * 0.40, 0.025 * S, L.frontPlateZ + L.plateD * 0.5 + 0.018 * S);
    chemStick.rotation.z = 0.24;
    vestRoot.add(karabiner, chemStick);

    const ifakPouch = markNamedPart(makeMesh(
        'side_ifak_pouch_l',
        makeRoundedBox(0.056 * S, 0.118 * S, 0.095 * S, 0.012 * S, 2, 2.4),
        matCordura
    ));
    ifakPouch.position.set(L.waistRx + 0.052 * S, -0.135 * S, -0.01 * S);
    vestRoot.add(ifakPouch);
    mountSurfaceDecal('decal_ifak_cross', ifakPouch, matIfakDecal, [0.054 * S, 0.054 * S], {
        face: '+x', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: vestRoot
    });

    const canisterPouch = markNamedPart(makeMesh(
        'side_canister_pouch_r',
        makeRoundedBox(0.052 * S, 0.115 * S, 0.068 * S, 0.012 * S, 2, 2.4),
        matPlate
    ));
    canisterPouch.position.set(-(L.waistRx + 0.050 * S), -0.135 * S, -0.01 * S);
    const canisterCap = makeMesh('side_canister_cap_r', new THREE.CylinderGeometry(0.020 * S, 0.022 * S, 0.036 * S, 10), matMetal);
    canisterCap.position.set(-(L.waistRx + 0.050 * S), -0.066 * S, -0.01 * S);
    vestRoot.add(canisterPouch, canisterCap);

    const dragHandle = makeMesh(
        'rear_drag_handle',
        makeTaperedTube([
            [-0.075 * S, 0.215 * S, L.rearPlateZ - L.plateD * 0.5],
            [-0.065 * S, 0.252 * S, L.rearPlateZ - L.plateD * 0.5 - 0.028 * S],
            [0.065 * S, 0.252 * S, L.rearPlateZ - L.plateD * 0.5 - 0.028 * S],
            [0.075 * S, 0.215 * S, L.rearPlateZ - L.plateD * 0.5]
        ], 0.011 * S, 12, 8, { profile: 'strap', aspect: 0.55, normalHint: [0, 0, -1] }),
        matWebbing
    );
    const rearStrobeBase = makeMesh('rear_iff_strobe_base', makeRoundedBox(0.044 * S, 0.036 * S, 0.020 * S, 0.006 * S, 2, 2.4), matPolymer);
    rearStrobeBase.position.set(0.075 * S, 0.215 * S, L.rearPlateZ - L.plateD * 0.5 - 0.006 * S);
    const rearStrobeDome = makeMesh('rear_iff_strobe_dome', makeFaceted(new THREE.OctahedronGeometry(L.rStrobe, 0)), matEmissive, false);
    rearStrobeDome.position.set(0.075 * S, 0.215 * S, L.rearPlateZ - L.plateD * 0.5 - 0.018 * S);
    vestRoot.add(dragHandle, rearStrobeBase, rearStrobeDome);

    if (hasShoulderGuards) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pPivot = markNamedPart(mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                vestRoot,
                [sgn * (L.shoulderHalfW + 0.012 * S), 0.255 * S, 0],
                {
                    role: 'shoulder_guard',
                    kind: 'rigid_pivot',
                    order: 'XYZ',
                    axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 45] } : { z: [-45, 10] },
                    defaultOpenRatio: openAmount * 0.25
                }
            ));
            const pOffset = makeOffsetGroup(pPivot, `pauldron_${side}_offset`, { rot: [0, 0, sgn * openAmount * 0.22] });
            const hingeBracket = makeMesh(
                `pauldron_hinge_${side}`,
                makeRoundedBox(0.045 * S, 0.024 * S, 0.068 * S, 0.006 * S, 2, 2.3),
                matMetal
            );
            hingeBracket.position.set(-sgn * 0.010 * S, 0.005 * S, 0);

            const upperShell = makeMesh(
                `pauldron_upper_${side}`,
                makeCurvedPatch(0.145 * S * L.pauldronScale, 0.145 * S * L.pauldronScale, 0.022 * S, 1.8, 1.4, { segX: 8, segY: 8, oval: 0.72 }),
                matPlate
            );
            upperShell.position.set(sgn * 0.062 * S * L.pauldronScale, -0.055 * S * L.pauldronScale, 0);
            upperShell.rotation.y = sgn * Math.PI * 0.5;
            upperShell.rotation.x = 0.24;

            const lowerLame = makeMesh(
                `pauldron_lower_${side}`,
                makeCurvedPatch(0.125 * S * L.pauldronScale, 0.092 * S * L.pauldronScale, 0.018 * S, 1.9, 1.1, { segX: 8, segY: 6, oval: 0.65 }),
                matCordura
            );
            lowerLame.position.set(sgn * 0.078 * S * L.pauldronScale, -0.142 * S * L.pauldronScale, 0);
            lowerLame.rotation.y = sgn * Math.PI * 0.5;
            lowerLame.rotation.x = 0.10;

            const guardRim = makeMesh(
                `pauldron_trim_${side}`,
                makeRoundedBox(0.022 * S, 0.022 * S, 0.105 * S * L.pauldronScale, 0.006 * S, 2, 2.3),
                matWebbing
            );
            guardRim.position.set(sgn * 0.072 * S * L.pauldronScale, -0.095 * S * L.pauldronScale, 0);

            pOffset.add(hingeBracket, upperShell, lowerLame, guardRim);
            addCollider({
                name: `col_pauldron_${side}`, type: 'box', parentNode: pPivot,
                center: [sgn * 0.065 * S * L.pauldronScale, -0.095 * S * L.pauldronScale, 0],
                halfExtents: [0.045 * S * L.pauldronScale, 0.105 * S * L.pauldronScale, 0.082 * S * L.pauldronScale],
                layer: 'equipment'
            });
        }
    }

    if (hasBackPackModule) {
        const rearPackBody = markNamedPart(makeMesh(
            'rear_hydration_pack',
            makeRoundedBox(L.plateW * 0.86, L.plateH * 0.82, 0.098 * S, 0.022 * S, 2, 2.5, 0.92),
            matCordura
        ));
        rearPackBody.position.set(0, -0.005 * S, L.rearPlateZ - L.plateD * 0.5 - 0.042 * S);
        const rearPackArmor = makeMesh(
            'rear_pack_armor_shell',
            makeRecessedPanel(L.plateW * 0.72, L.plateH * 0.44, 0.024 * S, 0.016 * S, 0.010 * S, 0.006 * S, { upAxis: '-z' }),
            matPlate
        );
        rearPackArmor.position.set(0, -0.065 * S, L.rearPlateZ - L.plateD * 0.5 - 0.092 * S);

        const radioBox = makeMesh('rear_radio_unit', makeRoundedBox(0.056 * S, 0.135 * S, 0.044 * S, 0.010 * S, 2, 2.4), matPolymer);
        radioBox.position.set(-L.plateW * 0.44, 0.045 * S, L.rearPlateZ - L.plateD * 0.5 - 0.044 * S);
        const radioAntenna = makeMesh(
            'rear_radio_antenna',
            makeTaperedTube([
                [-L.plateW * 0.44, 0.108 * S, L.rearPlateZ - L.plateD * 0.5 - 0.044 * S],
                [-L.plateW * 0.46, 0.275 * S, L.rearPlateZ - L.plateD * 0.5 - 0.052 * S],
                [-L.plateW * 0.49, 0.425 * S, L.rearPlateZ - L.plateD * 0.5 - 0.072 * S]
            ], [L.rAntenna * 1.4, L.rAntenna * 0.5], 12, 6),
            matMetal
        );
        vestRoot.add(rearPackBody, rearPackArmor, radioBox, radioAntenna);

        const corePivot = markNamedPart(mountPivotAtLocal(
            'core_pivot',
            vestRoot,
            [0, 0.075 * S, L.rearPlateZ - L.plateD * 0.5 - 0.088 * S],
            { role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] } }
        ));
        const breachCore = makeMesh('rear_breach_power_cell', makeRoundedBox(0.088 * S, 0.046 * S, 0.026 * S, 0.008 * S, 2, 2.3), matEmissive, false);
        corePivot.add(breachCore);

        const slidePivot = markNamedPart(mountPivotAtLocal(
            'pouch_slide_pivot',
            vestRoot,
            [0, 0.078 * S, L.rearPlateZ - L.plateD * 0.5 - 0.102 * S],
            { role: 'pouch_slide', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [0, L.slideMaxY] }, defaultOpenRatio: openAmount }
        ));
        const slideOffset = makeOffsetGroup(slidePivot, 'pouch_slide_offset', { rot: [0, 0, 0], pos: [0, openAmount * L.slideMaxY, 0] });
        const slideCover = makeMesh('rear_slide_pouch_cover', makeRoundedBox(L.plateW * 0.66, 0.105 * S, 0.028 * S, 0.010 * S, 2, 2.4), matPlate);
        const slideGrip = makeMesh('rear_slide_pouch_grip', makeRoundedBox(0.068 * S, 0.018 * S, 0.014 * S, 0.004 * S, 2, 2.2), matMetal);
        slideGrip.position.set(0, 0.036 * S, -0.016 * S);
        slideOffset.add(slideCover, slideGrip);

        addCollider({
            name: 'col_rear_pack', type: 'box', parentNode: vestRoot,
            center: [0, 0.01 * S, L.rearPlateZ - L.plateD * 0.5 - 0.055 * S],
            halfExtents: [L.plateW * 0.48, L.plateH * 0.44, 0.068 * S],
            layer: 'equipment'
        });
    } else {
        for (let r = 0; r < 4; r++) {
            const rearMolle = makeMesh(
                `rear_plate_molle_${r + 1}`,
                makeRoundedBox(L.plateW * 0.72, 0.020 * S, 0.012 * S, 0.004 * S, 2, 2.2),
                matWebbing
            );
            rearMolle.position.set(0, (-0.11 + r * 0.065) * S, L.rearPlateZ - L.plateD * 0.5 - 0.005 * S);
            vestRoot.add(rearMolle);
        }
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('belt_pouch_l', vestRoot, [L.waistRx + 0.085 * S, -0.135 * S, -0.01 * S], [0, Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('shoulder_mount_r', vestRoot, [-L.shoulderHalfW * 0.70, 0.315 * S, 0.01 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_vest_torso', type: 'box', parentNode: vestRoot,
        center: [0, 0.01 * S, 0.01 * S],
        halfExtents: [L.chestRx + 0.075 * S, L.torsoH * 0.54, L.chestRz + 0.082 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}