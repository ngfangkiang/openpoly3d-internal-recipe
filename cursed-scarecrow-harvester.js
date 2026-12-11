// Asset: cursed_scarecrow_harvester | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Pivot: bottom-center

export const meta = {
    id: 'cursed_scarecrow_harvester',
    name: 'Cursed Scarecrow Harvester with Pumpkin Helm',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'scarecrow', 'pumpkin', 'harvester', 'halloween', 'dark_fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harvest_ember', options: ['harvest_ember', 'blight_moss', 'blood_moon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.90, max: 1.22, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'witch_brim', options: ['witch_brim', 'crown_vines', 'stem_bare'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Harvest Ember', values: { colorway: 'harvest_ember', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'witch_brim', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Stalker', values: { colorway: 'harvest_ember', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'stem_bare', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dread Reaper', values: { colorway: 'blood_moon', accentColor: '', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'witch_brim', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Blight Lantern', values: { colorway: 'blight_moss', accentColor: '#39FF88', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'crown_vines', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Thorny Sovereign', values: { colorway: 'blood_moon', accentColor: '#FF5E3A', buildWidth: 0.98, pauldronsTier: 3, headgearStyle: 'crown_vines', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cursed_harvest_scythe', 'haunted_pumpkin_lantern', 'tattered_crow_familiar', 'cursed_cornfield_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, mountPivotAtLocal, makeBonePivot, makeOffsetGroup, makeStrutBetween,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, bindAutoSkinByAxis, snapToSurface,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harvest_ember', 'blight_moss', 'blood_moon'], 'harvest_ember');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.22, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['witch_brim', 'crown_vines', 'stem_bare'], 'witch_brim');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        harvest_ember: {
            pumpkin: '#D96B27', pumpkinDark: '#7C3616', coat: '#4D3B32', burlap: '#9B7D56',
            leather: '#4B3020', wood: '#6E4A2E', straw: '#D4B062', scarf: '#8B2E2E',
            iron: '#3A3F47', brass: '#C99642', vine: '#3F5D34', ember: '#FF9E2C', voidHex: '#241B22'
        },
        blight_moss: {
            pumpkin: '#8A8F3D', pumpkinDark: '#474F22', coat: '#2E3A36', burlap: '#7E7A60',
            leather: '#362E28', wood: '#4F4434', straw: '#B8AE6A', scarf: '#386B58',
            iron: '#333C40', brass: '#A89B54', vine: '#2B593B', ember: '#39FF88', voidHex: '#1C2422'
        },
        blood_moon: {
            pumpkin: '#B83A2D', pumpkinDark: '#5D1A18', coat: '#2C242B', burlap: '#7C6559',
            leather: '#382224', wood: '#4A312A', straw: '#C49A5E', scarf: '#7A1F2B',
            iron: '#32343D', brass: '#C48A47', vine: '#4A2B36', ember: '#FF5E3A', voidHex: '#1F161D'
        }
    };

    inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.harvest_ember;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.208 * S,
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
        crossBarHalfW: 0.35 * S * Math.max(0.95, buildWidth * 0.92),
        crossPostTopY: 0.56 * S,
        crossPostBotY: 0.08 * S
    });

    const matPumpkin = makeMat('mat_scarecrow_pumpkin', 'organic_skin', { color: pal.pumpkin, roughness: 0.46, metalness: 0.02, microKind: 'hide_wrinkle', aoBottom: 0.68 });
    const matPumpkinRib = makeMat('mat_scarecrow_pumpkin_rib', 'organic_skin', { color: pal.pumpkinDark, roughness: 0.52, metalness: 0.02, microKind: 'bark', aoBottom: 0.66 });
    const matCoat = makeMat('mat_scarecrow_coat', 'cloth_accent', { color: pal.coat, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matBurlap = makeMat('mat_scarecrow_burlap', 'primary_surface', { color: pal.burlap, roughness: 0.90, metalness: 0.02, microKind: 'woven_basket' });
    const matScarf = makeMat('mat_scarecrow_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_scarecrow_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_scarecrow_wood', 'wood_natural', { color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'bark' });
    const matStraw = makeMat('mat_scarecrow_straw', 'wood_natural', { color: pal.straw, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matVine = makeMat('mat_scarecrow_vine', 'wood_natural', { color: pal.vine, roughness: 0.74, metalness: 0.02, microKind: 'bark' });
    const matIron = makeMat('mat_scarecrow_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_scarecrow_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.30 });
    const matVoid = makeMat('mat_scarecrow_void', 'secondary_trim', { color: pal.voidHex, roughness: 0.92, metalness: 0.0 });
    const matEmber = makeMat('mat_scarecrow_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.08,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.45,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPumpkinFaceDecal = makeCanvasDecal('decal_pumpkin_face', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.voidHex;
        ctx.strokeStyle = pal.pumpkinDark;
        ctx.lineWidth = 6;
        // Carved triangle nose
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.36);
        ctx.lineTo(w * 0.43, h * 0.50);
        ctx.lineTo(w * 0.57, h * 0.50);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Inner ember nose glow
        ctx.fillStyle = emberHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.41);
        ctx.lineTo(w * 0.46, h * 0.485);
        ctx.lineTo(w * 0.54, h * 0.485);
        ctx.closePath();
        ctx.fill();
        // Jagged carved jack-o'-lantern grin
        ctx.fillStyle = pal.voidHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.16, h * 0.60);
        ctx.lineTo(w * 0.27, h * 0.66);
        ctx.lineTo(w * 0.34, h * 0.60);
        ctx.lineTo(w * 0.42, h * 0.68);
        ctx.lineTo(w * 0.50, h * 0.61);
        ctx.lineTo(w * 0.58, h * 0.68);
        ctx.lineTo(w * 0.66, h * 0.60);
        ctx.lineTo(w * 0.73, h * 0.66);
        ctx.lineTo(w * 0.84, h * 0.60);
        ctx.lineTo(w * 0.78, h * 0.79);
        ctx.lineTo(w * 0.64, h * 0.76);
        ctx.lineTo(w * 0.50, h * 0.83);
        ctx.lineTo(w * 0.36, h * 0.76);
        ctx.lineTo(w * 0.22, h * 0.79);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Glowing inner grin ember band
        ctx.fillStyle = emberHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.23, h * 0.68);
        ctx.lineTo(w * 0.34, h * 0.65);
        ctx.lineTo(w * 0.42, h * 0.71);
        ctx.lineTo(w * 0.50, h * 0.66);
        ctx.lineTo(w * 0.58, h * 0.71);
        ctx.lineTo(w * 0.66, h * 0.65);
        ctx.lineTo(w * 0.77, h * 0.68);
        ctx.lineTo(w * 0.73, h * 0.75);
        ctx.lineTo(w * 0.50, h * 0.78);
        ctx.lineTo(w * 0.27, h * 0.75);
        ctx.closePath();
        ctx.fill();
        // Stitched scar marks on cheeks
        ctx.strokeStyle = pal.voidHex;
        ctx.lineWidth = 4;
        for (const sx of [0.15, 0.85]) {
            ctx.beginPath();
            ctx.moveTo(w * sx, h * 0.48);
            ctx.lineTo(w * sx, h * 0.56);
            ctx.stroke();
        }
    }, {
        size: 512, roughness: 0.32, metalness: 0.04,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.35,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('decal_burlap_patch', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.burlap;
        ctx.strokeStyle = pal.leather;
        ctx.lineWidth = 8;
        ctx.fillRect(w * 0.14, h * 0.14, w * 0.72, h * 0.72);
        ctx.strokeRect(w * 0.14, h * 0.14, w * 0.72, h * 0.72);
        ctx.strokeStyle = pal.straw;
        ctx.lineWidth = 5;
        for (let i = 0; i < 4; i++) {
            const p = 0.24 + i * 0.17;
            ctx.beginPath(); ctx.moveTo(w * p, h * 0.09); ctx.lineTo(w * p, h * 0.20); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(w * p, h * 0.80); ctx.lineTo(w * p, h * 0.91); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(w * 0.09, h * p); ctx.lineTo(w * 0.20, h * p); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(w * 0.80, h * p); ctx.lineTo(w * 0.91, h * p); ctx.stroke();
        }
    }, { size: 256, roughness: 0.88, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harvest_ember;
        const g = rHex(applied.accentColor, p.ember);
        if (matByName.mat_scarecrow_pumpkin) matByName.mat_scarecrow_pumpkin.color.set(p.pumpkin);
        if (matByName.mat_scarecrow_pumpkin_rib) matByName.mat_scarecrow_pumpkin_rib.color.set(p.pumpkinDark);
        if (matByName.mat_scarecrow_coat) matByName.mat_scarecrow_coat.color.set(p.coat);
        if (matByName.mat_scarecrow_burlap) matByName.mat_scarecrow_burlap.color.set(p.burlap);
        if (matByName.mat_scarecrow_scarf) matByName.mat_scarecrow_scarf.color.set(p.scarf);
        if (matByName.mat_scarecrow_leather) matByName.mat_scarecrow_leather.color.set(p.leather);
        if (matByName.mat_scarecrow_wood) matByName.mat_scarecrow_wood.color.set(p.wood);
        if (matByName.mat_scarecrow_straw) matByName.mat_scarecrow_straw.color.set(p.straw);
        if (matByName.mat_scarecrow_vine) matByName.mat_scarecrow_vine.color.set(p.vine);
        if (matByName.mat_scarecrow_iron) matByName.mat_scarecrow_iron.color.set(p.iron);
        if (matByName.mat_scarecrow_brass) matByName.mat_scarecrow_brass.color.set(p.brass);
        if (matByName.mat_scarecrow_ember) {
            matByName.mat_scarecrow_ember.color.set(g);
            setDayEmissive(matByName.mat_scarecrow_ember, g, 0.45);
            setNightEmissive(matByName.mat_scarecrow_ember, g, 1.55);
        }
        if (matByName.decal_pumpkin_face) {
            setDayEmissive(matByName.decal_pumpkin_face, g, 0.35);
            setNightEmissive(matByName.decal_pumpkin_face, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // Torso, Pelvis & Layered Harvester Garments (<= 3 stacked shells)
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matBurlap);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('scarecrow_torso', torsoSpec.makeTorsoGeo(), matBurlap));
    trunk.torsoPivot.add(torsoMesh);

    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.014 * S, hemFlare: 0.028 * S
    });
    const coatMesh = markNamedPart(makeMesh('scarecrow_coat', coatGeo, matCoat));
    trunk.torsoPivot.add(coatMesh);
    coatGeo.dispose();

    mountSurfaceDecal('coat_burlap_patch', coatMesh, matPatchDecal, [0.095 * S, 0.095 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0.085 * S, -0.055 * S], conformToSurface: 'auto', parent: trunk.torsoPivot
    });

    const harnessGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.54, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.015 * S
    });
    const harnessMesh = markNamedPart(makeMesh('iron_chest_harness', harnessGeo, matIron));
    harnessMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(harnessMesh);
    harnessGeo.dispose();

    // Cursed Ember Lantern Heart Core (core_pivot)
    const corePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.010 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [corePos[0], trunk.toUpperTorsoY(corePos[1]), corePos[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 1.2 }
    });
    const coreFrameGeo = makeLatheProfile([[0, -0.044 * S], [0.044 * S, -0.044 * S], [0.052 * S, 0], [0.044 * S, 0.044 * S], [0, 0.044 * S]], 12);
    coreFrameGeo.rotateX(Math.PI * 0.5);
    const coreFrame = makeMesh('chest_lantern_bezel', coreFrameGeo, matBrass);
    coreFrame.position.set(0, 0, -0.006 * S);
    corePivot.add(coreFrame);
    coreFrameGeo.dispose();

    const rCore = 0.032 * S;
    const coreOrbGeo = makeRoundedBox(rCore * 1.6, rCore * 1.8, rCore * 1.3, rCore * 0.45, 2, 2.2);
    corePivot.add(markNamedPart(makeMesh('cursed_ember_core', coreOrbGeo, matEmber, false)));
    coreOrbGeo.dispose();
    for (const ang of [-0.55, 0.55]) {
        const bar = makeMesh(`core_cage_bar_${ang > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.072 * S, 6), matIron);
        bar.position.set(Math.sin(ang) * 0.022 * S, 0, 0.020 * S);
        corePivot.add(bar);
    }

    // Heavy Rope & Leather Belt + Buckle + Asymmetric Hip Pouch & Diagonal Bandolier
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(makeMesh('harvest_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.102 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.062 * S, 0.054 * S, 0.024 * S, 0.008 * S, 2, 2.4);
    const buckle = makeMesh('harvest_belt_buckle', buckleGeo, matBrass);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [-L.torsoW * 0.34, L.torsoH * 0.90, 0.02 * S],
        [L.torsoW * 0.46, 0.11 * S, 0.03 * S],
        { mode: 'cross_chest', clearance: 0.020 * S, strapWidth: 0.038 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(makeMesh('harvester_bandolier', strapGeo, matLeather));
    strapGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, 1.25, 0.014 * S);
    const pouchGeo = makeRoundedBox(0.064 * S, 0.082 * S, 0.052 * S, 0.014 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('harvest_hip_pouch', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.set(0.06, 0.42, -0.08);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    // Tattered Skinned Waist Coattail
    const coattailGeo = makeSubdividedSheet(pelvisW * 0.92, 0.30 * S, 0.012 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.92, bottomWidthRatio: 1.28,
        curveZ: -0.055 * S, wrapCurvX: 1.25, pleatAmp: 0.010 * S, pleatCount: 3, centered: false
    });
    const coattailPivot = makeBonePivot('coattail_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 42], z: [-18, 18] }
    });
    const coattailRig = bindAutoSkinByAxis('tattered_coattail', coattailGeo, matCoat, {
        boneCount: 2, bonePrefix: 'coattail', axis: 'y', invert: true, pinRoot: true, parent: coattailPivot
    });
    if (coattailRig && coattailRig.mesh) coattailRig.mesh.receiveShadow = false;
    coattailGeo.dispose();

    // Back-View Hero Anchor: Weathered Wooden Scarecrow Cross-Post + Bindings + Hanging Lantern Charm
    const backPostZ = -(L.torsoD * 0.5 + 0.055 * S);
    const postCenterY = trunk.toUpperTorsoY((L.crossPostBotY + L.crossPostTopY) * 0.5);
    const postH = L.crossPostTopY - L.crossPostBotY;
    const rPost = 0.028 * S;
    const vertPostGeo = makeRoundedBox(rPost * 2.0, postH, rPost * 1.9, 0.008 * S, 2, 2.2, 0.92);
    const vertPost = markNamedPart(makeMesh('scarecrow_back_post', vertPostGeo, matWood));
    vertPost.position.set(0, postCenterY, backPostZ);
    vertPost.rotation.set(0.04, 0, -0.03);
    trunk.upperTorsoHost.add(vertPost);
    vertPostGeo.dispose();

    const crossBarY = trunk.toUpperTorsoY(L.shoulderLocalY + 0.04 * S);
    const crossBarGeo = makeRoundedBox(L.crossBarHalfW * 2.0, 0.052 * S, 0.048 * S, 0.010 * S, 2, 2.2, 1.0);
    const crossBar = markNamedPart(makeMesh('scarecrow_crossbar', crossBarGeo, matWood));
    crossBar.position.set(0, crossBarY, backPostZ - 0.012 * S);
    crossBar.rotation.set(0.03, 0, 0.045);
    trunk.upperTorsoHost.add(crossBar);
    crossBarGeo.dispose();

    // Mechanical bridge brackets anchoring cross-post into upper torso
    makeStrutBetween('post_bracket_top', [0, crossBarY - 0.02 * S, -L.torsoD * 0.36], [0, crossBarY - 0.02 * S, backPostZ], 0.018 * S, matLeather, { embed: 0.02 * S, parent: trunk.upperTorsoHost });
    makeStrutBetween('post_bracket_bot', [0, trunk.toUpperTorsoY(0.18 * S), -L.torsoD * 0.34], [0, trunk.toUpperTorsoY(0.18 * S), backPostZ], 0.016 * S, matLeather, { embed: 0.02 * S, parent: trunk.upperTorsoHost });

    // Crossed rope lashing at post junction
    for (const sgn of [-1, 1]) {
        const lashGeo = makeTaperedTube([
            [-sgn * 0.048 * S, crossBarY - 0.048 * S, backPostZ + 0.015 * S],
            [0, crossBarY, backPostZ - 0.042 * S],
            [sgn * 0.048 * S, crossBarY + 0.048 * S, backPostZ + 0.015 * S]
        ], 0.010 * S, 10, 6, { profile: 'round' });
        trunk.upperTorsoHost.add(makeMesh(`cross_lashing_${sgn > 0 ? 'l' : 'r'}`, lashGeo, matStraw));
        lashGeo.dispose();
    }

    // Hanging mini-charm lantern on left end of crossbar (Hero Asymmetry)
    const charmAnchorX = L.crossBarHalfW * 0.84;
    const charmY = crossBarY - 0.068 * S;
    makeStrutBetween('crossbar_charm_cord', [charmAnchorX, crossBarY, backPostZ - 0.012 * S], [charmAnchorX, charmY + 0.022 * S, backPostZ - 0.012 * S], 0.005 * S, matIron, { embed: 0.012 * S, parent: trunk.upperTorsoHost });
    const charmCapGeo = makeLatheProfile([[0, -0.028 * S], [0.024 * S, -0.022 * S], [0.028 * S, 0], [0.020 * S, 0.026 * S], [0, 0.032 * S]], 8);
    const charmMesh = makeMesh('crossbar_ember_charm', charmCapGeo, matEmber, false);
    charmMesh.position.set(charmAnchorX, charmY, backPostZ - 0.012 * S);
    trunk.upperTorsoHost.add(charmMesh);
    charmCapGeo.dispose();

    // Neck Post, Rope Collar & Protruding Straw Tufts
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.12 * S, 12), matWood);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.054 * S, -0.022 * S], [0.088 * S, -0.020 * S], [0.094 * S, 0.0],
        [0.086 * S, 0.022 * S], [0.054 * S, 0.024 * S], [0.054 * S, -0.022 * S]
    ], 16);
    const collarMesh = makeMesh('neck_rope_collar', collarGeo, matStraw);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.005 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.25;
        const tilt = (rand() - 0.5) * 0.18;
        const tuftGeo = makeTaperedTube([
            [Math.sin(ang) * 0.065 * S, 0, Math.cos(ang) * 0.065 * S],
            [Math.sin(ang) * 0.115 * S, -0.016 * S + tilt * 0.04 * S, Math.cos(ang) * 0.115 * S],
            [Math.sin(ang) * 0.145 * S, -0.042 * S, Math.cos(ang) * 0.145 * S]
        ], [0.014 * S, 0.010 * S, 0.003 * S], 6, 5, { profile: 'blade_lock', widthHint: [0, 1, 0] });
        const tuft = makeMesh(`collar_straw_${i}`, tuftGeo, matStraw);
        tuft.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), 0);
        trunk.upperTorsoHost.add(tuft);
        tuftGeo.dispose();
    }

    // Pumpkin Helm Head (makeVinylHead + Gourd Ribs + Forged Iron Brow Frame + Carved Face + Morphs)
    const headMesh = markNamedPart(makeMesh('pumpkin_helm_head', makeVinylHead(L.headH, 20), matPumpkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const ribAzimuths = [-148, -112, -76, -40, 40, 76, 112, 148, 180];
    const rRib = 0.022 * S;
    for (let i = 0; i < ribAzimuths.length; i++) {
        const az = ribAzimuths[i];
        const pts = [];
        const rads = [];
        const elevs = [-72, -38, 0, 38, 74];
        for (let j = 0; j < elevs.length; j++) {
            const p = evalVinylHeadPoint(L.headH, az, elevs[j], 0.006 * S);
            pts.push([p[0], p[1] + L.headH * 0.46, p[2]]);
            rads.push(rRib * (j === 0 || j === elevs.length - 1 ? 0.55 : 1.0));
        }
        const ribGeo = makeTaperedTube(pts, rads, 10, 6, { profile: 'round' });
        trunk.headPivot.add(makeMesh(`pumpkin_rib_${i}`, ribGeo, matPumpkinRib));
        ribGeo.dispose();
    }

    // Forged Iron Harvester Helm Guard framing the Pumpkin Gourd
    const helmCfg = {
        style: 'open_face',
        expand: 1.06, crownExpand: 1.07, sideExpand: 1.08, backExpand: 1.08,
        wallThick: 0.018 * S, faceOpenHalfWDeg: 62, faceTopElevDeg: 34, faceBotElevDeg: -56,
        cheekDropDeg: 28, napeDropDeg: 22, browPeak: 0.018 * S, browOverhang: 0.015 * S
    };
    const helmShellGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
    const helmShell = markNamedPart(makeMesh('iron_helm_cage', helmShellGeo, matIron));
    helmShell.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(helmShell);
    helmShellGeo.dispose();

    // Carved Glowing Eyes & Face Decal + 6-Channel Morphs
    const rEye = 0.072 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: emberHex, scleraColor: pal.voidHex,
            pupilShape: 'slit', highlightStyle: 'star', showLash: false,
            showEyelid: true, eyelidColor: pal.pumpkinDark, skinMat: matPumpkinRib
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -2, normalOffset: -rEye * 0.24
        });
    }

    mountSurfaceDecal('pumpkin_carved_face', headMesh, matPumpkinFaceDecal, [L.headRx * 1.18, L.headH * 0.56], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.048 * S], conformToSurface: 'auto', parent: trunk.headPivot
    });

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matPumpkin, lip: matVoid, oralCavity: matVoid, teeth: matEmber
    }, { headH: L.headH, noseStyle: 'none', mouthStyle: 'stoic_line' });

    // Gnarled Pumpkin Stem (always present at crown)
    const rStem = 0.026 * S;
    const stemGeo = makeTaperedTube([
        [0, L.headH * 0.88, 0],
        [0.014 * S, L.headH * 0.99, -0.012 * S],
        [0.048 * S, L.headH * 1.09, -0.036 * S],
        [0.072 * S, L.headH * 1.13, -0.022 * S]
    ], [rStem * 1.35, rStem, rStem * 0.72, rStem * 0.42], 10, 7, { profile: 'round' });
    trunk.headPivot.add(markNamedPart(makeMesh('pumpkin_stem', stemGeo, matVine)));
    stemGeo.dispose();

    // Headgear Variants (Structure Knob)
    if (headgearStyle === 'witch_brim') {
        const hatGroup = makeOffsetGroup(trunk.headPivot, 'witch_hat_offset', { rot: [-0.08, 0.06, -0.10], pos: [0, L.headH * 0.86, -0.01 * S] });
        const brimGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0.008 * S], [0.27 * S, 0.022 * S], [0.33 * S, 0.002 * S],
            [0.335 * S, -0.012 * S], [0.25 * S, 0.002 * S], [0.14 * S, -0.010 * S], [0, -0.012 * S]
        ], 20);
        hatGroup.add(markNamedPart(makeMesh('harvester_hat_brim', brimGeo, matCoat)));
        brimGeo.dispose();

        const coneGeo = makeTaperedTube([
            [0, -0.005 * S, 0],
            [0.015 * S, 0.14 * S, -0.02 * S],
            [0.068 * S, 0.28 * S, -0.065 * S],
            [0.135 * S, 0.34 * S, -0.088 * S]
        ], [0.165 * S, 0.110 * S, 0.048 * S, 0.012 * S], 14, 12, { profile: 'round' });
        hatGroup.add(markNamedPart(makeMesh('harvester_hat_crown', coneGeo, matCoat)));
        coneGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0.156 * S, 0.008 * S], [0.172 * S, 0.010 * S], [0.168 * S, 0.056 * S],
            [0.150 * S, 0.056 * S], [0.156 * S, 0.008 * S]
        ], 18);
        hatGroup.add(makeMesh('harvester_hat_band', bandGeo, matScarf));
        bandGeo.dispose();

        const hatBuckleGeo = makeRoundedBox(0.052 * S, 0.046 * S, 0.018 * S, 0.006 * S, 2, 2.4);
        const hatBuckle = makeMesh('harvester_hat_buckle', hatBuckleGeo, matBrass);
        hatBuckle.position.set(0.032 * S, 0.034 * S, 0.166 * S);
        hatBuckle.rotation.y = 0.18;
        hatGroup.add(hatBuckle);
        hatBuckleGeo.dispose();
    } else if (headgearStyle === 'crown_vines') {
        const crownY = L.headH * 0.80;
        const crownPts = [];
        for (let i = 0; i <= 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            crownPts.push([Math.sin(a) * 0.195 * S, crownY + Math.sin(a * 3) * 0.016 * S, Math.cos(a) * 0.185 * S]);
        }
        const vineRingGeo = makeTaperedTube(crownPts, 0.016 * S, 24, 6, { profile: 'round', closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('thorny_vine_crown', vineRingGeo, matVine)));
        vineRingGeo.dispose();

        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + 0.15;
            const spireGeo = makeLatheProfile([[0, 0], [0.018 * S, 0.008 * S], [0.010 * S, 0.068 * S], [0, 0.105 * S]], 6);
            const spire = makeMesh(`crown_thorn_${i}`, spireGeo, i % 2 === 0 ? matIron : matVine);
            spire.position.set(Math.sin(a) * 0.19 * S, crownY, Math.cos(a) * 0.18 * S);
            spire.rotation.set(Math.cos(a) * 0.18, 0, -Math.sin(a) * 0.18);
            trunk.headPivot.add(spire);
            spireGeo.dispose();
        }
    } else {
        for (const sgn of [-1, 1]) {
            const curlGeo = makeTaperedTube([
                [0, L.headH * 0.91, 0],
                [sgn * 0.095 * S, L.headH * 0.94, 0.03 * S],
                [sgn * 0.155 * S, L.headH * 0.87, -0.02 * S],
                [sgn * 0.125 * S, L.headH * 0.82, -0.06 * S]
            ], [0.012 * S, 0.009 * S, 0.007 * S, 0.004 * S], 10, 5, { profile: 'round' });
            trunk.headPivot.add(makeMesh(`pumpkin_vine_curl_${sgn > 0 ? 'l' : 'r'}`, curlGeo, matVine));
            curlGeo.dispose();
        }
    }

    // Skinned Arms, Straw Wrist Cuffs, Mitten Hands & Tiered Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCoat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, cuffGeo, matLeather));
        cuffGeo.dispose();

        // Protruding straw tufts at wrist cuff
        for (let k = 0; k < 2; k++) {
            const ang = k * Math.PI + sgn * 0.4;
            const wTuftGeo = makeTaperedTube([
                [Math.cos(ang) * 0.036 * S, -L.lowerArmLen * 0.72, Math.sin(ang) * 0.036 * S],
                [Math.cos(ang) * 0.062 * S, -L.lowerArmLen * 0.94, Math.sin(ang) * 0.062 * S]
            ], [0.010 * S, 0.003 * S], 5, 5, { profile: 'round' });
            arm.lowerAttachFrame.add(makeMesh(`wrist_straw_${side}_${k}`, wTuftGeo, matStraw));
            wTuftGeo.dispose();
        }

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
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.14 * S, 0.022 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.14 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const spikeGeo = makeLatheProfile([[0, 0], [0.016 * S, 0.008 * S], [0.008 * S, 0.064 * S], [0, 0.088 * S]], 6);
                const spike = makeMesh(`pauldron_spike_${side}`, spikeGeo, matBrass);
                spike.position.set(sgn * (pW * 0.42), 0.052 * S, 0);
                spike.rotation.z = -sgn * 0.48;
                pPivot.add(spike);
                spikeGeo.dispose();
            }
        }
    }

    // Skinned Legs, Rope Knee Wraps & Armored Harvester Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matBurlap, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeWrapGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.04, yEndFrac: 0.32,
            clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`knee_wrap_${side}`, kneeWrapGeo, matStraw));
        kneeWrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Asymmetric Tattered Harvester Scarf (skinned chain after outer shells)
    buildHumanoidScarf(torsoSpec, trunk, matScarf, {
        scale: S, side: 'l', cowlYFrac: 0.90, tasselMat: matStraw
    });

    // Mandatory & Role-Specific Semantic Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.15 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), backPostZ - 0.036 * S], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0], pouchPos[1] + 0.04 * S, pouchPos[2]], [0, 0.42, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.crossBarHalfW * 0.82, crossBarY + 0.032 * S, backPostZ - 0.012 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_scarecrow_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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