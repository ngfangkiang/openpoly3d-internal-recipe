// Asset: orc_druid | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi stocky Orc Druid (biped_humanoid) with tusked jaw, antler crown/moss hood, bark harness, druid totem back-anchor & skinned waist coattail.
// Rig: 11-Joint Golden Skeleton (lite_11 / standard_15 ready) + jaw_pivot + pauldron_l/r_pivot + robe_hem_1..2_bone + core_pivot.

export const meta = {
    id: 'orc_druid',
    name: 'Orc Druid',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'druid_totem_caster'],
    sceneTags: ['character', 'orc', 'druid', 'shaman', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_grove', options: ['moss_grove', 'autumn_briar', 'twilight_spore'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.18, min: 1.04, max: 1.32, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'antler_crown', options: ['antler_crown', 'moss_hood', 'bare_mohawk'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moss Grove Druid', values: { colorway: 'moss_grove', accentColor: '', buildWidth: 1.18, pauldronsTier: 2, headgearStyle: 'antler_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Wildspeaker', values: { colorway: 'moss_grove', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'bare_mohawk', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Briar Archdruid', values: { colorway: 'autumn_briar', accentColor: '', buildWidth: 1.32, pauldronsTier: 3, headgearStyle: 'antler_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Twilight Spore Mystic', values: { colorway: 'twilight_spore', accentColor: '#00E5FF', buildWidth: 1.18, pauldronsTier: 2, headgearStyle: 'moss_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Briar Hooded Warden', values: { colorway: 'autumn_briar', accentColor: '#FF9E2C', buildWidth: 1.11, pauldronsTier: 3, headgearStyle: 'moss_hood', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['gnarled_druid_staff', 'wooden_totem_shield', 'forest_spirit_wolf', 'ancient_grove_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHoodShell, mountPivotAtLocal, makeBonePivot, makeStrutBetween,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_grove', 'autumn_briar', 'twilight_spore'], 'moss_grove');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.04, 1.32, 1.18);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['antler_crown', 'moss_hood', 'bare_mohawk'], 'antler_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        moss_grove: {
            skin: '#6E9656', robe: '#356B49', leather: '#5A3A22', bark: '#7A5230',
            bone: '#E6D9BE', metal: '#C99644', hair: '#2A211D', leaf: '#56A846', rune: '#4CE87A'
        },
        autumn_briar: {
            skin: '#7C9452', robe: '#9A4B2E', leather: '#4B2F1D', bark: '#684023',
            bone: '#DFCCA8', metal: '#D8A64A', hair: '#38241C', leaf: '#C97028', rune: '#FF9E2C'
        },
        twilight_spore: {
            skin: '#5B7E6C', robe: '#2F3D54', leather: '#2C2538', bark: '#463A4C',
            bone: '#D6DCE4', metal: '#8FA2B6', hair: '#222632', leaf: '#38A69B', rune: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.moss_grove;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.224 * S,
        headRz: 0.208 * S,
        torsoH: 0.45 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.255 * S,
        hipY: 0.67 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.225 * S,
        lowerArmLen: 0.215 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.315 * S,
        lowerLegLen: 0.315 * S,
        soleH: 0.046 * S
    });

    const matSkin = makeMat('mat_orc_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02, aoMode: 'warm' });
    const matRobe = makeMat('mat_druid_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_druid_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBark = makeMat('mat_druid_bark', 'wood_natural', { color: pal.bark, roughness: 0.78, metalness: 0.02, microKind: 'bark' });
    const matBone = makeMat('mat_druid_bone', 'primary_surface', { color: pal.bone, roughness: 0.56, metalness: 0.03, microKind: 'horn_bone' });
    const matMetal = makeMat('mat_druid_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.30 });
    const matHair = makeMat('mat_orc_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matLeaf = makeMat('mat_druid_leaf', 'cloth_accent', { color: pal.leaf, roughness: 0.82, metalness: 0.02 });
    const matRune = makeMat('mat_druid_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.28,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalRuneMat = makeCanvasDecal('mat_druid_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#3B281B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.042;
        ctx.beginPath();
        for (let i = 0; i <= 48; i++) {
            const t = i / 48;
            const ang = t * Math.PI * 3.4;
            const rad = r * (0.12 + 0.54 * t);
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.36, metalness: 0.08,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_grove;
        const rCol = rHex(applied.accentColor, p.rune);
        if (matByName.mat_orc_skin) matByName.mat_orc_skin.color.set(p.skin);
        if (matByName.mat_druid_robe) matByName.mat_druid_robe.color.set(p.robe);
        if (matByName.mat_druid_leather) matByName.mat_druid_leather.color.set(p.leather);
        if (matByName.mat_druid_bark) matByName.mat_druid_bark.color.set(p.bark);
        if (matByName.mat_druid_bone) matByName.mat_druid_bone.color.set(p.bone);
        if (matByName.mat_druid_metal) matByName.mat_druid_metal.color.set(p.metal);
        if (matByName.mat_orc_hair) matByName.mat_orc_hair.color.set(p.hair);
        if (matByName.mat_druid_leaf) matByName.mat_druid_leaf.color.set(p.leaf);
        if (matByName.mat_druid_rune) {
            matByName.mat_druid_rune.color.set(rCol);
            setDayEmissive(matByName.mat_druid_rune, rCol, 0.28);
            setNightEmissive(matByName.mat_druid_rune, rCol, 1.45);
        }
        if (matByName.mat_druid_rune_decal) {
            setDayEmissive(matByName.mat_druid_rune_decal, rCol, 0.22);
            setNightEmissive(matByName.mat_druid_rune_decal, rCol, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.215 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('orc_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.92, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 32, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('druid_tunic', tunicGeo, matRobe)));
    tunicGeo.dispose();

    const barkPlateGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.50, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S, openFrontDeg: 18
    });
    const barkPlate = markNamedPart(makeMesh('bark_chest_harness', barkPlateGeo, matBark));
    barkPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(barkPlate);
    barkPlateGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.14 * S, {
        overOuterGarment: true, thickness: 0.017 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('druid_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.072 * S, 0.064 * S, 0.024 * S, 0.010 * S, 2, 2.4);
    const buckleFrame = makeMesh('druid_belt_buckle', buckleFrameGeo, matBark);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
    const buckleGem = makeMesh('belt_rune_gem', buckleGemGeo, matRune, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.014 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Hero Asymmetry #1: Diagonal herb bandolier across chest + glowing herb vial on right chest + belt pouch on left hip
    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0.02 * S],
        [-L.torsoW * 0.44, 0.11 * S, 0.04 * S],
        { mode: 'cross_chest', inBackMountSpace: false, clearance: 0.012 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('druid_bandolier_strap', strapGeo, matLeather)));
    strapGeo.dispose();

    const vialAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, -0.44, 0.020 * S);
    const vialBodyGeo = makeLatheProfile([
        [0, -0.042 * S], [0.022 * S, -0.036 * S], [0.025 * S, 0.008 * S],
        [0.013 * S, 0.026 * S], [0.015 * S, 0.040 * S], [0, 0.040 * S]
    ], 12);
    const vialBody = makeMesh('chest_herb_vial', vialBodyGeo, matRune);
    vialBody.position.set(vialAnchor[0], vialAnchor[1], vialAnchor[2]);
    vialBody.rotation.set(0.08, -0.35, -0.36);
    trunk.torsoPivot.add(vialBody);
    vialBodyGeo.dispose();

    const vialCorkGeo = new THREE.CylinderGeometry(0.014 * S, 0.012 * S, 0.020 * S, 10);
    const vialCork = makeMesh('chest_vial_cork', vialCorkGeo, matBark, false);
    vialCork.position.set(0, 0.044 * S, 0);
    vialBody.add(vialCork);
    vialCorkGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 1.38, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.092 * S, 0.078 * S, 0.016 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('druid_herb_pouch_l', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1] - 0.03 * S, pouchPos[2]);
    pouchMesh.rotation.set(0.05, 0.14, 0.18);
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.074 * S, 0.042 * S, 0.084 * S, 0.010 * S, 2, 2.3);
    const pouchFlap = makeMesh('druid_pouch_flap', pouchFlapGeo, matRobe, false);
    pouchFlap.position.set(0, 0.034 * S, 0.004 * S);
    pouchMesh.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchClaspGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const pouchClasp = makeMesh('druid_pouch_clasp', pouchClaspGeo, matMetal, false);
    pouchClasp.position.set(0.036 * S, 0.012 * S, 0.004 * S);
    pouchMesh.add(pouchClasp);
    pouchClaspGeo.dispose();

    // Sculpted bark-and-leaf neck collar around neck_column
    const rNeck = 0.064 * S;
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, rNeck, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.014 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const rCollar = 0.088 * S;
        collarPts.push([Math.sin(a) * rCollar, Math.cos(a) * -0.012 * S, Math.cos(a) * rCollar * 0.94]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.026 * S, 20, 8, { closed: true });
    const collarMesh = makeMesh('druid_moss_collar', collarGeo, matLeaf);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Back Focal Anchor (Back 3/4 Polish): Carved Wooden Druid Totem Rack + Circular Rune Disc + Energy Core
    const backZ = -(L.torsoD * 0.5 + 0.022 * S);
    const totemHubY = trunk.toUpperTorsoY(L.torsoH * 0.64);
    const totemPlaqueGeo = makeRoundedBox(0.165 * S, 0.165 * S, 0.036 * S, 0.022 * S, 2, 2.3);
    const totemPlaque = markNamedPart(makeMesh('back_totem_plaque', totemPlaqueGeo, matBark));
    totemPlaque.position.set(0, totemHubY, backZ - 0.014 * S);
    trunk.upperTorsoHost.add(totemPlaque);
    totemPlaqueGeo.dispose();

    mountSurfaceDecal('back_totem_rune_decal', totemPlaque, decalRuneMat, [0.125 * S, 0.125 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    for (const sgn of [-1, 1]) {
        const stavePts = [
            [sgn * 0.055 * S, totemHubY - 0.13 * S, backZ - 0.012 * S],
            [sgn * 0.088 * S, totemHubY, backZ - 0.026 * S],
            [sgn * 0.115 * S, totemHubY + 0.145 * S, backZ - 0.044 * S],
            [sgn * 0.145 * S, totemHubY + 0.21 * S, backZ - 0.030 * S]
        ];
        const staveGeo = makeTaperedTube(stavePts, [0.016 * S, 0.020 * S, 0.015 * S, 0.007 * S], 12, 8);
        trunk.upperTorsoHost.add(makeMesh(`back_totem_stave_${sgn > 0 ? 'l' : 'r'}`, staveGeo, matBone));
        staveGeo.dispose();

        const charmGeo = makeFaceted(new THREE.ConeGeometry(0.016 * S, 0.058 * S, 6));
        const charm = makeMesh(`back_totem_charm_${sgn > 0 ? 'l' : 'r'}`, charmGeo, matMetal, false);
        charm.position.set(sgn * 0.072 * S, totemHubY - 0.125 * S, backZ - 0.022 * S);
        charm.rotation.set(0.08, 0, sgn * 0.14);
        trunk.upperTorsoHost.add(charm);
        charmGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, totemHubY + 0.115 * S, backZ - 0.032 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    });
    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0));
    corePivot.add(markNamedPart(makeMesh('druid_seed_core', coreGeo, matRune, false)));
    coreGeo.dispose();

    // Skinned Waist Coattail (Back + Front Tabard)
    const robePivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(hipSlice.rz + 0.016 * S)], {
        role: 'cloth_chain', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 42], y: [-18, 18], z: [-18, 18] }
    });
    const coatSheetGeo = makeSubdividedSheet(0.32 * S * buildWidth, 0.34 * S, 0.014 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.82, bottomWidthRatio: 1.24,
        curveZ: -0.045 * S, wrapCurvX: 1.15, pleatAmp: 0.010 * S, pleatCount: 3, centered: false
    });
    const coatRig = bindAutoSkinByAxis('druid_coattail', coatSheetGeo, matRobe, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robePivot
    });
    coatSheetGeo.dispose();
    if (coatRig && coatRig.bones) {
        for (const b of coatRig.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
                axes: ['x', 'y', 'z'], limitsDeg: { x: [-15, 40], y: [-18, 18], z: [-18, 18] }
            });
        }
    }

    const tabardGeo = makeRoundedBox(0.115 * S, 0.22 * S, 0.016 * S, 0.008 * S, 2, 2.2, 0.86);
    const frontTabard = makeMesh('druid_front_tabard', tabardGeo, matRobe);
    frontTabard.position.set(0, -0.055 * S, hipSlice.rz + 0.022 * S);
    frontTabard.rotation.x = -0.08;
    trunk.hipsPivot.add(frontTabard);
    tabardGeo.dispose();

    // Head, Orc Face, Ears, Brow Ridges & Headgear
    const headMesh = markNamedPart(makeMesh('orc_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: runeHex, pupilShape: 'slit',
            highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -rEye * 0.22
        });

        const browP0 = evalVinylHeadPoint(L.headH, sgn * 9, 10, 0.006 * S);
        const browP1 = evalVinylHeadPoint(L.headH, sgn * 22, 13, 0.010 * S);
        const browP2 = evalVinylHeadPoint(L.headH, sgn * 36, 10, 0.005 * S);
        const browGeo = makeTaperedTube([browP0, browP1, browP2], [0.012 * S, 0.017 * S, 0.010 * S], 8, 7);
        const browMesh = makeMesh(`orc_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matSkin);
        browMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();

        const earBase = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.014 * S);
        const earMid = [earBase[0] + sgn * 0.048 * S, earBase[1] + 0.018 * S, earBase[2] - 0.018 * S];
        const earTip = [earBase[0] + sgn * 0.095 * S, earBase[1] + 0.046 * S, earBase[2] - 0.042 * S];
        const earGeo = makeTaperedTube([earBase, earMid, earTip], [0.024 * S, 0.018 * S, 0.005 * S], 8, 7);
        const earMesh = makeMesh(`orc_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matSkin);
        earMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(earMesh);
        earGeo.dispose();

        if (sgn > 0) {
            const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
            const earRing = makeMesh('orc_ear_ring_l', ringGeo, matMetal, false);
            earRing.position.set(earMid[0], earMid[1] + L.headH * 0.46 - 0.014 * S, earMid[2]);
            earRing.rotation.set(0.2, 0.6, 0.15);
            trunk.headPivot.add(earRing);
            ringGeo.dispose();
        }
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSkin, teeth: matBone
    }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle === 'feral_snout' ? 'feral_snout' : 'feral_snout',
        mouthStyle: 'tusked_jaw'
    });

    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.01 * S, 0.14 * S], [0, 0, 0], {
            accepts: ['vfx_breath']
        });
    }

    // Headgear & Hair Variants
    if (headgearStyle === 'moss_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', expand: 0.026 * S, wallThick: 0.018 * S,
            faceOpenHalfWDeg: 56, browPeak: 0.026 * S, tailLength: 0.14 * S
        });
        const hoodMesh = markNamedPart(makeMesh('druid_moss_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const peakPt = evalVinylHeadPoint(L.headH, 0, 44, 0.044 * S);
        const hoodGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
        const hoodGem = makeMesh('hood_peak_rune', hoodGemGeo, matRune, false);
        hoodGem.position.set(peakPt[0], peakPt[1] + L.headH * 0.46, peakPt[2]);
        trunk.headPivot.add(hoodGem);
        hoodGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const sprigPts = [
                evalVinylHeadPoint(L.headH, sgn * 50, 26, 0.034 * S),
                evalVinylHeadPoint(L.headH, sgn * 62, 40, 0.056 * S),
                evalVinylHeadPoint(L.headH, sgn * 72, 54, 0.072 * S)
            ];
            const sprigGeo = makeTaperedTube(sprigPts, [0.012 * S, 0.010 * S, 0.005 * S], 8, 6);
            const sprig = makeMesh(`hood_vine_sprig_${sgn > 0 ? 'l' : 'r'}`, sprigGeo, matLeaf);
            sprig.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(sprig);
            sprigGeo.dispose();
        }
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matMetal });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        if (headgearStyle === 'antler_crown') {
            const bandPts = [];
            for (let i = 0; i < 16; i++) {
                const az = (i / 16) * 360 - 180;
                const el = 26 + 4 * Math.cos((az * Math.PI) / 180);
                bandPts.push(evalVinylHeadPoint(L.headH, az, el, 0.014 * S));
            }
            const bandGeo = makeTaperedTube(bandPts, 0.014 * S, 24, 8, { closed: true });
            const bandMesh = markNamedPart(makeMesh('druid_antler_circlet', bandGeo, matBark));
            bandMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(bandMesh);
            bandGeo.dispose();

            const browGemPt = evalVinylHeadPoint(L.headH, 0, 31, 0.026 * S);
            const browGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0));
            const browGem = makeMesh('crown_rune_gem', browGemGeo, matRune, false);
            browGem.position.set(browGemPt[0], browGemPt[1] + L.headH * 0.46, browGemPt[2]);
            trunk.headPivot.add(browGem);
            browGemGeo.dispose();

            for (const sgn of [-1, 1]) {
                const aBase = evalVinylHeadPoint(L.headH, sgn * 44, 34, 0.008 * S);
                const aMid = [aBase[0] + sgn * 0.075 * S, aBase[1] + 0.088 * S, aBase[2] - 0.015 * S];
                const aTip = [aBase[0] + sgn * 0.145 * S, aBase[1] + 0.195 * S, aBase[2] - 0.055 * S];
                const antlerGeo = makeTaperedTube([aBase, aMid, aTip], [0.020 * S, 0.014 * S, 0.005 * S], 10, 7);
                const antler = markNamedPart(makeMesh(`druid_antler_${sgn > 0 ? 'l' : 'r'}`, antlerGeo, matBone));
                antler.position.set(0, L.headH * 0.46, 0);
                trunk.headPivot.add(antler);
                antlerGeo.dispose();

                const tineTip = [aMid[0] + sgn * 0.025 * S, aMid[1] + 0.072 * S, aMid[2] + 0.036 * S];
                const tineGeo = makeTaperedTube([aMid, tineTip], [0.011 * S, 0.004 * S], 6, 6);
                const tine = makeMesh(`druid_antler_tine_${sgn > 0 ? 'l' : 'r'}`, tineGeo, matBone);
                tine.position.set(0, L.headH * 0.46, 0);
                trunk.headPivot.add(tine);
                tineGeo.dispose();

                const leafGeo = makeFaceted(new THREE.DodecahedronGeometry(0.020 * S, 0));
                const leafTuft = makeMesh(`antler_moss_${sgn > 0 ? 'l' : 'r'}`, leafGeo, matLeaf, false);
                leafTuft.position.set(aMid[0], aMid[1] + L.headH * 0.46, aMid[2]);
                leafTuft.rotation.set(rand() * 0.4, rand() * 0.6, rand() * 0.4);
                trunk.headPivot.add(leafTuft);
                leafGeo.dispose();
            }
        } else {
            // Hero Asymmetry #2 (bare_mohawk): bone hair pin skewed across upper crown
            const pinA = evalVinylHeadPoint(L.headH, 34, 58, 0.016 * S);
            const pinB = evalVinylHeadPoint(L.headH, -38, 62, 0.016 * S);
            const pinMesh = makeStrutBetween('mohawk_bone_pin',
                [pinA[0], pinA[1] + L.headH * 0.46, pinA[2]],
                [pinB[0], pinB[1] + L.headH * 0.46, pinB[2]],
                [0.011 * S, 0.007 * S], matBone, { embed: 0.004 * S, parent: trunk.headPivot }
            );
            markNamedPart(pinMesh);
        }
    }

    // Skinned Arms, Bracers, Mitten Hands & Tiered Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.045 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.84,
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.007 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bark_bracer_${side}`, bracerGeo, matBark));
        bracerGeo.dispose();

        const bandGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.42, yEndFrac: 0.56,
            clearance: 0.022 * S, flareTop: 0.003 * S, flareBot: 0.003 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bracer_bronze_band_${side}`, bandGeo, matMetal, false));
        bandGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const wrapGeo = makeConformedLimbCuff(arm, {
                segment: 'upper', yStartFrac: 0.06, yEndFrac: 0.46,
                clearance: 0.013 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
            });
            arm.upperAttachFrame.add(makeMesh(`shoulder_wrap_${side}`, wrapGeo, matLeather));
            wrapGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(
                pW, 0.14 * S, 0.024 * S,
                2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.14 * S), { oval: 0.74 }
            ), 0.12);
            const pMesh = markNamedPart(makeMesh(`bark_pauldron_${side}`, pGeo, matBark));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
            const rivet = makeMesh(`pauldron_rivet_${side}`, rivetGeo, matMetal, false);
            rivet.position.set(sgn * (pW * 0.42), 0.036 * S, 0.032 * S);
            pPivot.add(rivet);
            rivetGeo.dispose();

            if (side === 'l') {
                const mossGeo = makeFaceted(new THREE.DodecahedronGeometry(0.032 * S, 0));
                const mossPad = makeMesh('pauldron_moss_l', mossGeo, matLeaf);
                mossPad.position.set(pW * 0.36, 0.046 * S, -0.018 * S);
                mossPad.scale.set(1.25, 0.62, 1.05);
                pPivot.add(mossPad);
                mossGeo.dispose();
            }

            if (pauldronsTier >= 3) {
                const hornPts = [
                    [sgn * (pW * 0.38), 0.032 * S, 0],
                    [sgn * (pW * 0.66), 0.095 * S, -0.012 * S],
                    [sgn * (pW * 0.82), 0.165 * S, -0.026 * S]
                ];
                const hornGeo = makeTaperedTube(hornPts, [0.022 * S, 0.015 * S, 0.005 * S], 8, 7);
                pPivot.add(makeMesh(`pauldron_horn_${side}`, hornGeo, matBone));
                hornGeo.dispose();

                const studGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
                const stud = makeMesh(`pauldron_rune_${side}`, studGeo, matRune, false);
                stud.position.set(sgn * (pW * 0.46), 0.034 * S, -0.036 * S);
                pPivot.add(stud);
                studGeo.dispose();
            }
        }
    }

    // Skinned Legs, Fur Shin Wraps & Druid Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shinWrapGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.50,
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`shin_wrap_${side}`, shinWrapGeo, matRobe));
        shinWrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matBark, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S });
    }

    // Standard & Role-Driven Sockets + Analytical Collider
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.15 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -(L.torsoD * 0.5 + 0.055 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.03 * S, pouchPos[1] - 0.02 * S, pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [L.shoulderHalfW + 0.05 * S, trunk.toUpperTorsoY(L.shoulderLocalY + 0.11 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_orc_druid_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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