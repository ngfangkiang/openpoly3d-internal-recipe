// Asset: tank_commander | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi armored tank commander with articulated tanker goggles/helmet, tactical chest rig, Sam Browne strap, field binoculars, and modular dorsal radio pack.
// Rig: biped_humanoid (lite_11 / standard_15) with visor_pivot, pauldron_l/r_pivot, hip_holster_r, and belt_pouch_l.

export const meta = {
    id: 'tank_commander',
    name: 'Tank Commander',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'military', 'tank_commander', 'officer', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'urban_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.90, max: 1.22, step: 0.08 },
        headgearStyle: { type: 'select', group: 'structure', default: 'tanker_helmet', options: ['tanker_helmet', 'peaked_cap', 'beret'] },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Armored Commander', values: { colorway: 'olive_drab', accentColor: '', buildWidth: 1.06, headgearStyle: 'tanker_helmet', pauldronsTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Officer', values: { colorway: 'olive_drab', accentColor: '', buildWidth: 0.90, headgearStyle: 'beret', pauldronsTier: 1, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Tank Ace', values: { colorway: 'desert_sand', accentColor: '', buildWidth: 1.22, headgearStyle: 'tanker_helmet', pauldronsTier: 3, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Ops Commander', values: { colorway: 'urban_slate', accentColor: '#00E5FF', buildWidth: 1.06, headgearStyle: 'tanker_helmet', pauldronsTier: 3, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Parade Captain', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', buildWidth: 0.98, headgearStyle: 'peaked_cap', pauldronsTier: 1, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['main_battle_tank', 'tactical_field_binoculars', 'military_radio_backpack', 'armored_command_bunker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeRecessedPanel, bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'urban_slate'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.22, 1.06);
    const headgearStyle = pick(options.headgearStyle, ['tanker_helmet', 'peaked_cap', 'beret'], 'tanker_helmet');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, pauldronsTier, nightMode, scale: S });

    const PALETTES = {
        olive_drab: {
            jacket: '#4A5D3F', armor: '#394633', leather: '#4B3221', pants: '#3C4435',
            metal: '#C8A24A', steel: '#5B646F', skin: '#F0C09E', hair: '#2B2420',
            beret: '#263447', lens: '#38B6FF', led: '#39E67A'
        },
        desert_sand: {
            jacket: '#B89B72', armor: '#8A7456', leather: '#5A3A24', pants: '#967F5E',
            metal: '#D4A24C', steel: '#6A655E', skin: '#E9B590', hair: '#3A2A20',
            beret: '#7A2E33', lens: '#FF9E2C', led: '#FF9E2C'
        },
        urban_slate: {
            jacket: '#3E4756', armor: '#2A313D', leather: '#24272E', pants: '#2F3642',
            metal: '#A9B6C4', steel: '#4D5766', skin: '#ECC0A2', hair: '#232732',
            beret: '#222833', lens: '#00E5FF', led: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const ledHex = resolveHex(accentColor, pal.led);
    const lensHex = resolveHex(accentColor, pal.lens);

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
        soleH: 0.046 * S,
        hasRadioPack: pauldronsTier >= 2 ? 1 : 0
    });

    const matSkin = makeMat('mat_cmd_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_cmd_blush', 'organic_skin', { color: '#F08C7E', roughness: 0.48, metalness: 0.0 });
    const matJacket = makeMat('mat_cmd_jacket', 'cloth_accent', { color: pal.jacket, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matPants = makeMat('mat_cmd_pants', 'cloth_accent', { color: pal.pants, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matArmor = makeMat('mat_cmd_armor', 'primary_surface', { color: pal.armor, roughness: 0.52, metalness: 0.22, hdrMetalness: 0.55, microKind: 'panel_lines' });
    const matLeather = makeMat('mat_cmd_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matRubber = makeMat('mat_cmd_rubber', 'secondary_trim', { color: '#272B33', roughness: 0.82, metalness: 0.02, microKind: 'rubber' });
    const matBrass = makeMat('mat_cmd_brass', 'metal_hardware', { color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matSteel = makeMat('mat_cmd_steel', 'metal_hardware', { color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matHair = makeMat('mat_cmd_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matBeret = makeMat('mat_cmd_beret', 'cloth_accent', { color: pal.beret, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matVisor = makeMat('mat_cmd_visor', 'glass_clear', {
        color: lensHex, roughness: 0.10, metalness: 0.26, transparent: true, opacity: 0.78, depthWrite: false,
        emissive: lensHex, emissiveIntensity: nightMode ? 0.45 : 0.04,
        dayEmissive: lensHex, dayEmissiveIntensity: 0.04, nightEmissive: lensHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });
    const matLed = makeMat('mat_cmd_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.10,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.28, nightEmissive: ledHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalPatchMat = makeCanvasDecal('decal_armor_patch', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.20);
        ctx.lineTo(w * 0.76, h * 0.52);
        ctx.lineTo(w * 0.5, h * 0.62);
        ctx.lineTo(w * 0.24, h * 0.52);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('7TH', w * 0.5, h * 0.76, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.58, metalness: 0.10 });

    const decalRadioDialMat = makeCanvasDecal('decal_radio_dial', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#141B22';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.47, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#7E8C9A';
        ctx.lineWidth = w * 0.05;
        ctx.stroke();
        ctx.strokeStyle = ledHex;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.85, Math.PI * 2.15);
        ctx.stroke();
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.5);
        ctx.lineTo(w * 0.72, h * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#E6EEF5';
        ctx.font = `bold ${Math.round(w * 0.14)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FM-42', w * 0.5, h * 0.74, w * 0.58);
    }, {
        size: 256, clipCircle: true, roughness: 0.24, metalness: 0.12,
        dayEmissive: '#102428', dayEmissiveIntensity: 0.15,
        nightEmissive: ledHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const gLed = rHex(applied.accentColor, p.led);
        const gLens = rHex(applied.accentColor, p.lens);
        if (matByName.mat_cmd_jacket) matByName.mat_cmd_jacket.color.set(p.jacket);
        if (matByName.mat_cmd_pants) matByName.mat_cmd_pants.color.set(p.pants);
        if (matByName.mat_cmd_armor) matByName.mat_cmd_armor.color.set(p.armor);
        if (matByName.mat_cmd_leather) matByName.mat_cmd_leather.color.set(p.leather);
        if (matByName.mat_cmd_brass) matByName.mat_cmd_brass.color.set(p.metal);
        if (matByName.mat_cmd_steel) matByName.mat_cmd_steel.color.set(p.steel);
        if (matByName.mat_cmd_beret) matByName.mat_cmd_beret.color.set(p.beret);
        if (matByName.mat_cmd_visor) {
            matByName.mat_cmd_visor.color.set(gLens);
            setDayEmissive(matByName.mat_cmd_visor, gLens, 0.04);
            setNightEmissive(matByName.mat_cmd_visor, gLens, 0.45);
        }
        if (matByName.mat_cmd_led) {
            matByName.mat_cmd_led.color.set(gLed);
            setDayEmissive(matByName.mat_cmd_led, gLed, 0.28);
            setNightEmissive(matByName.mat_cmd_led, gLed, 1.45);
        }
        if (matByName.decal_radio_dial) {
            setDayEmissive(matByName.decal_radio_dial, '#102428', 0.15);
            setNightEmissive(matByName.decal_radio_dial, gLed, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    // Pelvis & Torso Core
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.070 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matPants);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matPants));
    trunk.torsoPivot.add(torsoMesh);

    // Garment Shell 1: Tanker Field Jacket
    const jacketGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 18, lapelFlare: 0.014 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('tanker_jacket', jacketGeo, matJacket)));
    jacketGeo.dispose();

    // Garment Shell 2: Armored Flak Vest / Chest Rig
    const vestGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.42, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const vestMesh = markNamedPart(makeMesh('tactical_vest', vestGeo, matArmor));
    vestMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(vestMesh);
    vestGeo.dispose();

    // Garment Shell 3: Heavy Duty Belt + Brass Buckle
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.140 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('duty_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.002 * S);
    const buckleGeo = makeRoundedBox(0.062 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckleMesh = makeMesh('belt_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    // Sculpted Upturned Jacket Collar (around neck_column)
    const collarPts = [
        [0, -0.020 * S],
        [0.068 * S, -0.020 * S],
        [0.088 * S, -0.010 * S],
        [0.094 * S, 0.022 * S],
        [0.080 * S, 0.030 * S],
        [0.064 * S, 0.016 * S],
        [0, 0.016 * S]
    ];
    const collarGeo = makeLatheProfile(collarPts, 18);
    const collarMesh = makeMesh('jacket_collar', collarGeo, matLeather);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.006 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Asymmetric Hero Accent 1: Sam Browne Diagonal Cross-Chest Strap
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.58, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.15, 0.004 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.018 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S
    });
    const strapMesh = markNamedPart(makeMesh('sam_browne_strap', strapGeo, matLeather));
    trunk.torsoPivot.add(strapMesh);
    strapGeo.dispose();

    // Chest Shoulder Mic Handset clipped to left strap + glowing PTT LED
    const micAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, 0.42, 0.016 * S);
    const micGeo = makeRoundedBox(0.044 * S, 0.068 * S, 0.026 * S, 0.008 * S, 2, 2.4);
    const micMesh = makeMesh('chest_radio_handset', micGeo, matRubber);
    micMesh.position.set(micAnchor[0], trunk.toUpperTorsoY(micAnchor[1]), micAnchor[2]);
    micMesh.rotation.set(-0.08, 0.34, 0.14);
    trunk.upperTorsoHost.add(micMesh);
    micGeo.dispose();

    const micLedGeo = new THREE.SphereGeometry(0.007 * S, 8, 8);
    const micLedMesh = makeMesh('handset_status_led', micLedGeo, matLed, false);
    micLedMesh.position.set(0.010 * S, 0.018 * S, 0.013 * S);
    micMesh.add(micLedMesh);
    micLedGeo.dispose();

    // Division Patch Plate + Circular Insignia Decal on Right Chest
    const badgeAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.70, -0.36, 0.010 * S);
    const badgePlateGeo = new THREE.CylinderGeometry(0.036 * S, 0.038 * S, 0.012 * S, 16);
    badgePlateGeo.rotateX(Math.PI * 0.5);
    const badgePlate = makeMesh('chest_badge_plate', badgePlateGeo, matSteel);
    badgePlate.position.set(badgeAnchor[0], trunk.toUpperTorsoY(badgeAnchor[1]), badgeAnchor[2]);
    badgePlate.rotation.set(0, -0.34, 0);
    trunk.upperTorsoHost.add(badgePlate);
    badgePlateGeo.dispose();
    mountSurfaceDecal('decal_chest_insignia', badgePlate, decalPatchMat, [0.064 * S, 0.064 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Field Binoculars slung on Center-Lower Chest
    const binocAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.46, 0, 0.026 * S);
    const binocGroup = new THREE.Group();
    binocGroup.name = 'field_binoculars_group';
    binocGroup.position.set(binocAnchor[0], trunk.toUpperTorsoY(binocAnchor[1]), binocAnchor[2]);
    binocGroup.rotation.set(0.24, 0, 0.06);
    trunk.upperTorsoHost.add(binocGroup);

    const rBinoc = 0.020 * S;
    const binocBarrelGeo = makeLatheProfile([
        [0, -0.042 * S], [rBinoc * 1.15, -0.042 * S], [rBinoc * 1.12, -0.010 * S],
        [rBinoc * 0.90, 0.028 * S], [rBinoc * 0.85, 0.044 * S], [0, 0.044 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const bMesh = makeMesh(`binoc_barrel_${sgn > 0 ? 'l' : 'r'}`, binocBarrelGeo, matRubber);
        bMesh.position.set(sgn * 0.026 * S, 0, 0);
        binocGroup.add(bMesh);
        const lensGeo = new THREE.CylinderGeometry(rBinoc * 0.86, rBinoc * 0.86, 0.008 * S, 10);
        const lensMesh = makeMesh(`binoc_lens_${sgn > 0 ? 'l' : 'r'}`, lensGeo, matVisor, false);
        lensMesh.position.set(sgn * 0.026 * S, -0.042 * S, 0);
        binocGroup.add(lensMesh);
        lensGeo.dispose();
    }
    binocBarrelGeo.dispose();
    const bridgeGeo = makeRoundedBox(0.048 * S, 0.024 * S, 0.022 * S, 0.005 * S, 2, 2.2);
    binocGroup.add(makeMesh('binoc_bridge', bridgeGeo, matSteel));
    bridgeGeo.dispose();

    // Asymmetric Belt Gear: Left Map/Ammo Pouch & Right Sidearm Holster
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, 1.48, 0.014 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.095 * S, 0.082 * S, 0.012 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('belt_pouch_l', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.062 * S, 0.036 * S, 0.088 * S, 0.008 * S, 2, 2.3);
    const pouchFlap = makeMesh('belt_pouch_flap_l', pouchFlapGeo, matArmor);
    pouchFlap.position.set(0.004 * S, 0.032 * S, 0);
    pouchMesh.add(pouchFlap);
    pouchFlapGeo.dispose();

    const holsterPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, -1.55, 0.016 * S);
    const holsterGeo = makeRoundedBox(0.052 * S, 0.135 * S, 0.086 * S, 0.012 * S, 2, 2.3, 1.18);
    const holsterMesh = markNamedPart(makeMesh('hip_holster_r', holsterGeo, matLeather));
    holsterMesh.position.set(holsterPos[0], holsterPos[1], holsterPos[2]);
    holsterMesh.rotation.set(0.12, 0, -0.06);
    trunk.torsoPivot.add(holsterMesh);
    holsterGeo.dispose();

    const holsterSnapGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.2);
    const holsterSnap = makeMesh('holster_snap_r', holsterSnapGeo, matBrass, false);
    holsterSnap.position.set(-0.024 * S, 0.028 * S, 0.010 * S);
    holsterMesh.add(holsterSnap);
    holsterSnapGeo.dispose();

    // Back-View Focal Anchor: Dorsal Tactical Radio Pack (tier >= 2) or Field Canteen + Map Case (tier 1)
    const backZ = -(L.torsoD * 0.5 + 0.024 * S);
    if (L.hasRadioPack) {
        const packW = (0.21 + (pauldronsTier === 3 ? 0.03 : 0)) * S;
        const packH = 0.24 * S;
        const packD = 0.115 * S;
        const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(packW, packH, packD, 0.022 * S, 2, 2.4), 0.10);
        const radioPack = markNamedPart(makeMesh('tactical_radio_pack', packGeo, matArmor));
        radioPack.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.58), backZ - packD * 0.42);
        trunk.upperTorsoHost.add(radioPack);
        packGeo.dispose();

        const bezelGeo = makeRecessedPanel(packW * 0.72, packH * 0.50, 0.024 * S, 0.012 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' });
        const bezelMesh = makeMesh('radio_dial_bezel', bezelGeo, matSteel);
        bezelMesh.position.set(0, 0.026 * S, -packD * 0.5 - 0.006 * S);
        radioPack.add(bezelMesh);
        bezelGeo.dispose();

        const rDial = 0.042 * S;
        const dialCapGeo = new THREE.CylinderGeometry(rDial, rDial, 0.010 * S, 16);
        dialCapGeo.rotateX(Math.PI * 0.5);
        const dialCap = makeMesh('radio_dial_cap', dialCapGeo, matRubber);
        dialCap.position.set(0, 0.026 * S, -packD * 0.5 - 0.016 * S);
        radioPack.add(dialCap);
        dialCapGeo.dispose();
        mountSurfaceDecal('decal_radio_dial_face', dialCap, decalRadioDialMat, [rDial * 1.82, rDial * 1.82], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const packLedGeo = new THREE.SphereGeometry(0.010 * S, 8, 8);
        const packLed = makeMesh('radio_power_led', packLedGeo, matLed, false);
        packLed.position.set(packW * 0.30, packH * 0.34, -packD * 0.5 - 0.006 * S);
        radioPack.add(packLed);
        packLedGeo.dispose();

        const battGeo = makeLatheProfile([
            [0, -0.060 * S], [0.024 * S, -0.060 * S], [0.026 * S, 0.052 * S], [0.020 * S, 0.060 * S], [0, 0.060 * S]
        ], 12);
        for (const sgn of [-1, 1]) {
            const batt = makeMesh(`radio_battery_${sgn > 0 ? 'l' : 'r'}`, battGeo, matSteel);
            batt.position.set(sgn * (packW * 0.5 + 0.012 * S), -0.015 * S, 0.008 * S);
            radioPack.add(batt);
        }
        battGeo.dispose();

        const whipPts = [
            [packW * 0.34, packH * 0.44, 0],
            [packW * 0.38, packH * 0.44 + 0.18 * S, -0.015 * S],
            [packW * 0.44, packH * 0.44 + 0.36 * S, -0.055 * S]
        ];
        const whipGeo = makeTaperedTube(whipPts, [0.009 * S, 0.005 * S, 0.003 * S], 10, 8);
        radioPack.add(makeMesh('radio_whip_antenna', whipGeo, matRubber));
        whipGeo.dispose();

        if (pauldronsTier >= 3) {
            const whipRGeo = makeTaperedTube([
                [-packW * 0.34, packH * 0.44, 0],
                [-packW * 0.36, packH * 0.44 + 0.14 * S, -0.010 * S],
                [-packW * 0.40, packH * 0.44 + 0.26 * S, -0.030 * S]
            ], [0.008 * S, 0.005 * S, 0.003 * S], 8, 8);
            radioPack.add(makeMesh('radio_aux_antenna', whipRGeo, matSteel));
            whipRGeo.dispose();
        }
    } else {
        const rearPackGeo = makeRoundedBox(0.155 * S, 0.125 * S, 0.072 * S, 0.018 * S, 2, 2.4);
        const rearPack = markNamedPart(makeMesh('rear_map_case', rearPackGeo, matLeather));
        rearPack.position.set(0.02 * S, 0.105 * S, backZ - 0.022 * S);
        trunk.torsoPivot.add(rearPack);
        rearPackGeo.dispose();

        const canteenGeo = makeLatheProfile([
            [0, -0.055 * S], [0.036 * S, -0.055 * S], [0.042 * S, 0],
            [0.032 * S, 0.045 * S], [0.016 * S, 0.056 * S], [0, 0.056 * S]
        ], 12);
        const canteen = makeMesh('rear_canteen', canteenGeo, matArmor);
        canteen.position.set(-0.088 * S, 0.095 * S, backZ - 0.016 * S);
        trunk.torsoPivot.add(canteen);
        canteenGeo.dispose();

        const strapBackGeo = makeRoundedBox(0.14 * S, 0.024 * S, 0.022 * S, 0.006 * S, 2, 2.2);
        const dragHandle = makeMesh('vest_drag_handle', strapBackGeo, matRubber);
        dragHandle.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.78), backZ + 0.008 * S);
        trunk.upperTorsoHost.add(dragHandle);
        strapBackGeo.dispose();
    }

    // Neck & Vinyl Head
    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: '#3A5068', highlightStyle: 'single', showLash: false, showEyelid: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
        const blushGeo = new THREE.SphereGeometry(0.026 * L.headH, 10, 8);
        blushGeo.scale(1.35, 0.72, 0.35);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'broad_veteran', mouthStyle: 'stoic_line'
    });

    const hairStyle = headgearStyle === 'beret' ? 'knight_parted' : 'short_crop';
    const hair = buildStylizedHairstyle(L.headH, hairStyle, matHair, { underHelmet: true, hasAhoge: false });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // Headgear Variants (tanker_helmet | peaked_cap | beret)
    if (headgearStyle === 'tanker_helmet') {
        const helmCfg = {
            style: 'combat_helm',
            expand: 1.09,
            crownExpand: 1.11,
            sideExpand: 1.12,
            backExpand: 1.10,
            wallThick: 0.024 * S,
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 24,
            faceBotElevDeg: -26,
            chinGuard: false
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('tanker_helmet_shell', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        // Padded leather crown ridge ribs
        for (const ribAz of [-26, 0, 26]) {
            const p0 = evalVinylHeadPoint(L.headH, ribAz, 32, 0.032 * S);
            const p1 = evalVinylHeadPoint(L.headH, ribAz, 74, 0.034 * S);
            const p2 = evalVinylHeadPoint(L.headH, 180 - ribAz, 52, 0.032 * S);
            const ribGeo = makeTaperedTube([p0, p1, p2], [0.012 * S, 0.015 * S, 0.011 * S], 10, 8, { profile: 'd_trim' });
            const ribMesh = makeMesh(`helm_pad_rib_${ribAz}`, ribGeo, matLeather);
            ribMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(ribMesh);
            ribGeo.dispose();
        }

        // Articulated Tactical Goggles (visor_pivot with Zeroed Rest Pose)
        const visorPivotRel = [0, 0.048 * S, 0.036 * S];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [
            visorPivotRel[0], L.headH * 0.46 + visorPivotRel[1], visorPivotRel[2]
        ], { role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 10] } });
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [nightMode ? 0 : -0.44, 0, 0] });
        const visorGeo = makeHelmetVisor(L.headH, {
            ...helmCfg, visorStyle: 'combat_goggle', pivotOrigin: visorPivotRel
        });
        visorOffset.add(markNamedPart(makeMesh('tanker_goggles_visor', visorGeo, matVisor)));
        visorGeo.dispose();

        // Armored Radio Earcups + Asymmetric Boom Mic & Stub Antenna
        const rEarCup = 0.056 * S;
        const earCupGeo = makeLatheProfile([
            [0, -0.022 * S], [rEarCup * 0.92, -0.022 * S], [rEarCup, 0],
            [rEarCup * 0.78, 0.028 * S], [0, 0.032 * S]
        ], 14);
        for (const sgn of [-1, 1]) {
            const earPos = evalVinylHeadPoint(L.headH, sgn * 90, -6, 0.028 * S);
            const earMesh = makeMesh(`headset_earcup_${sgn > 0 ? 'l' : 'r'}`, earCupGeo, matRubber);
            earMesh.position.set(earPos[0], L.headH * 0.46 + earPos[1], earPos[2]);
            earMesh.rotation.z = -sgn * Math.PI * 0.5;
            trunk.headPivot.add(earMesh);
        }
        earCupGeo.dispose();

        const micBase = evalVinylHeadPoint(L.headH, -88, -14, 0.042 * S);
        const micMid = evalVinylHeadPoint(L.headH, -54, -22, 0.054 * S);
        const micTip = evalVinylHeadPoint(L.headH, -16, -24, 0.034 * S);
        const boomGeo = makeTaperedTube([micBase, micMid, micTip], [0.008 * S, 0.006 * S, 0.011 * S], 10, 8);
        const boomMesh = makeMesh('headset_boom_mic', boomGeo, matRubber);
        boomMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(boomMesh);
        boomGeo.dispose();

        const antBase = evalVinylHeadPoint(L.headH, 92, 6, 0.038 * S);
        const antGeo = makeTaperedTube([
            antBase,
            [antBase[0] + 0.012 * S, antBase[1] + 0.095 * S, antBase[2] - 0.015 * S],
            [antBase[0] + 0.020 * S, antBase[1] + 0.175 * S, antBase[2] - 0.032 * S]
        ], [0.007 * S, 0.004 * S, 0.003 * S], 8, 8);
        const antMesh = makeMesh('helm_stub_antenna', antGeo, matSteel);
        antMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(antMesh);
        antGeo.dispose();
    } else if (headgearStyle === 'peaked_cap') {
        const capGroup = new THREE.Group();
        capGroup.name = 'officer_peaked_cap_group';
        capGroup.position.set(0, L.headH * 0.86, 0.005 * S);
        capGroup.rotation.set(-0.08, 0, 0);
        trunk.headPivot.add(capGroup);

        const capCrownGeo = makeLatheProfile([
            [0, -0.028 * S], [0.212 * S, -0.028 * S], [0.224 * S, 0.018 * S],
            [0.246 * S, 0.068 * S], [0.226 * S, 0.104 * S], [0.135 * S, 0.116 * S], [0, 0.118 * S]
        ], 20);
        capCrownGeo.scale(1.0, 1.0, 1.05);
        capGroup.add(markNamedPart(makeMesh('officer_cap_crown', capCrownGeo, matJacket)));
        capCrownGeo.dispose();

        const capBandGeo = new THREE.CylinderGeometry(0.220 * S, 0.216 * S, 0.044 * S, 20);
        const capBand = makeMesh('officer_cap_band', capBandGeo, matRubber);
        capBand.position.set(0, -0.004 * S, 0);
        capGroup.add(capBand);
        capBandGeo.dispose();

        const brimGeo = makeCurvedPatch(0.24 * S, 0.135 * S, 0.014 * S, 3.2 / Math.max(0.05, 0.24 * S), 1.0 / Math.max(0.05, 0.135 * S), { oval: 0.78 });
        const brimMesh = makeMesh('officer_cap_brim', brimGeo, matRubber);
        brimMesh.rotation.set(Math.PI * 0.56, 0, 0);
        brimMesh.position.set(0, -0.022 * S, 0.225 * S);
        capGroup.add(brimMesh);
        brimGeo.dispose();

        const capBadgeGeo = makeRoundedBox(0.052 * S, 0.044 * S, 0.018 * S, 0.008 * S, 2, 2.4);
        const capBadge = makeMesh('officer_cap_badge', capBadgeGeo, matBrass);
        capBadge.position.set(0, 0.048 * S, 0.236 * S);
        capGroup.add(capBadge);
        capBadgeGeo.dispose();
    } else {
        const beretGroup = new THREE.Group();
        beretGroup.name = 'armored_beret_group';
        beretGroup.position.set(-0.018 * S, L.headH * 0.87, -0.004 * S);
        beretGroup.rotation.set(-0.06, 0, -0.22);
        trunk.headPivot.add(beretGroup);

        const beretCrownGeo = makeLatheProfile([
            [0, -0.026 * S], [0.214 * S, -0.026 * S], [0.238 * S, 0.012 * S],
            [0.258 * S, 0.055 * S], [0.210 * S, 0.095 * S], [0.115 * S, 0.106 * S], [0, 0.108 * S]
        ], 20);
        beretCrownGeo.scale(1.06, 0.96, 1.02);
        beretGroup.add(markNamedPart(makeMesh('tanker_beret_crown', beretCrownGeo, matBeret)));
        beretCrownGeo.dispose();

        const beretBandGeo = new THREE.CylinderGeometry(0.216 * S, 0.214 * S, 0.028 * S, 20);
        const beretBand = makeMesh('tanker_beret_band', beretBandGeo, matLeather);
        beretBand.position.set(0, -0.018 * S, 0);
        beretGroup.add(beretBand);
        beretBandGeo.dispose();

        const flashGeo = makeRoundedBox(0.046 * S, 0.052 * S, 0.016 * S, 0.006 * S, 2, 2.3);
        const flashMesh = makeMesh('beret_regiment_flash', flashGeo, matBrass);
        flashMesh.position.set(0.088 * S, 0.036 * S, 0.224 * S);
        flashMesh.rotation.set(-0.12, 0.36, 0);
        beretGroup.add(flashMesh);
        flashGeo.dispose();
    }

    // Skinned Arms, Cuffs, Mitten Hands & Tiered Pauldrons
    const armLimitScale = pauldronsTier >= 3 ? 0.78 : 1.0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matJacket, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.049 * S, rEnd: 0.043 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`gauntlet_cuff_${side}`, cuffGeo, matLeather));
        cuffGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        // Epaulette rank tab on shoulders
        const epGeo = makeRoundedBox(0.082 * S, 0.016 * S, 0.044 * S, 0.005 * S, 2, 2.2);
        const epMesh = makeMesh(`shoulder_epaulette_${side}`, epGeo, matArmor);
        epMesh.position.set(sgn * (L.shoulderHalfW - 0.036 * S), trunk.toUpperTorsoY(L.torsoH * 0.93), 0);
        epMesh.rotation.z = -sgn * 0.16;
        trunk.upperTorsoHost.add(epMesh);
        epGeo.dispose();

        const pipGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.008 * S, 8);
        const pipMesh = makeMesh(`rank_pip_${side}`, pipGeo, matBrass, false);
        pipMesh.position.set(sgn * 0.016 * S, 0.010 * S, 0);
        epMesh.add(pipMesh);
        pipGeo.dispose();

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, Math.round(42 * armLimitScale)] } : { z: [-Math.round(42 * armLimitScale), 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const pTrimGeo = makeRoundedBox(pW * 0.76, 0.018 * S, 0.044 * S, 0.006 * S, 2, 2.2);
                const pTrim = makeMesh(`pauldron_trim_${side}`, pTrimGeo, matBrass);
                pTrim.position.set(sgn * (pW * 0.36), 0.042 * S, 0);
                pTrim.rotation.z = -sgn * 0.38;
                pPivot.add(pTrim);
                pTrimGeo.dispose();
            }
        }
    }

    // Skinned Legs, Tactical Knee Pads & Combat Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matPants, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.092 * S, 0.036 * S, 0.016 * S, 2, 2.4), 0.08);
        const kneePad = makeMesh(`knee_pad_${side}`, kneeGeo, matArmor);
        kneePad.position.set(0, -0.024 * S, 0.052 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matRubber, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Standard + Role-Specific Sockets & Analytical Collider
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [holsterPos[0] - 0.02 * S, holsterPos[1] + 0.04 * S, holsterPos[2]], [0, -Math.PI * 0.5, 0], {
        accepts: ['weapon_ranged', 'tool']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.02 * S, pouchPos[1] + 0.02 * S, pouchPos[2]], [0, Math.PI * 0.5, 0], {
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