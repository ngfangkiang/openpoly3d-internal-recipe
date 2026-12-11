// Asset: orc_siege_troll | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi hulking Orc Siege Troll (biped_humanoid, orc_monster track, 4.2x head ratio, back war-drum brazier rig).

export const meta = {
    id: 'orc_siege_troll',
    name: 'Orc Siege Troll',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'heavy_siege_boss'],
    sceneTags: ['character', 'orc', 'troll', 'siege', 'monster', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_horde', options: ['iron_horde', 'moss_berserker', 'ashen_warlord'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.28, min: 1.10, max: 1.42, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'war_helm', options: ['war_helm', 'mohawk_crest', 'horned_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Horde', values: { colorway: 'iron_horde', accentColor: '', buildWidth: 1.28, pauldronsTier: 2, headgearStyle: 'war_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Moss Raider', values: { colorway: 'moss_berserker', accentColor: '', buildWidth: 1.10, pauldronsTier: 1, headgearStyle: 'mohawk_crest', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Siege Warlord', values: { colorway: 'ashen_warlord', accentColor: '', buildWidth: 1.42, pauldronsTier: 3, headgearStyle: 'horned_crown', nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Night Siege', values: { colorway: 'ashen_warlord', accentColor: '#FF5E2B', buildWidth: 1.28, pauldronsTier: 3, headgearStyle: 'war_helm', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Berserker Chief', values: { colorway: 'moss_berserker', accentColor: '#FFB830', buildWidth: 1.20, pauldronsTier: 2, headgearStyle: 'mohawk_crest', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['iron_siege_maul', 'orc_war_banner', 'spiked_bulwark_shield', 'fortress_battering_ram'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        mountPivotAtLocal, makeBonePivot, makeSkinnedTube, makeTorsoConformedStrap,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_horde', 'moss_berserker', 'ashen_warlord'], 'iron_horde');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.10, 1.42, 1.28);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['war_helm', 'mohawk_crest', 'horned_crown'], 'war_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        iron_horde: { skin: '#6D8C54', cloth: '#9E3036', leather: '#523622', iron: '#434A54', brass: '#D4A24C', wood: '#7A502E', horn: '#E6D8BE', hair: '#262A34', ember: '#FF7A26' },
        moss_berserker: { skin: '#587A46', cloth: '#B85A2B', leather: '#47301E', iron: '#4D555E', brass: '#C9963E', wood: '#6B4628', horn: '#E2D2B4', hair: '#3B2820', ember: '#FFB830' },
        ashen_warlord: { skin: '#67706A', cloth: '#7A2430', leather: '#3A2820', iron: '#353B45', brass: '#CFA052', wood: '#5C3B24', horn: '#DDD5C7', hair: '#22262E', ember: '#FF4522' }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.iron_horde;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        headCenterY: 0.42 * S * 0.46,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.26 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.23 * S,
        lowerArmLen: 0.22 * S,
        hipSpreadX: 0.102 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.048 * S,
        rNeck: 0.062 * S,
        rDrum: 0.088 * S,
        drumLen: 0.26 * S
    });

    const matSkin = makeMat('mat_troll_skin', 'organic_skin', { color: pal.skin, roughness: 0.48, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matCloth = makeMat('mat_troll_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_troll_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_troll_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matIron = makeMat('mat_troll_iron', 'primary_surface', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal' });
    const matBrass = makeMat('mat_troll_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.30 });
    const matHorn = makeMat('mat_troll_horn', 'stone_mineral', { color: pal.horn, roughness: 0.58, metalness: 0.04, microKind: 'horn_bone' });
    const matHair = makeMat('mat_troll_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matEmber = makeMat('mat_troll_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.10,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.32, nightEmissive: emberHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matDecalDrum = makeCanvasDecal('mat_decal_drum_hide', (ctx, w, h) => {
        ctx.fillStyle = '#D9C29C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#523622';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#9E3036';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.76, h * 0.66);
        ctx.lineTo(w * 0.5, h * 0.54);
        ctx.lineTo(w * 0.24, h * 0.66);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#262A34';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.46, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.78, metalness: 0.02 });

    const matDecalFauld = makeCanvasDecal('mat_decal_horde_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E6D8BE';
        ctx.lineWidth = w * 0.07;
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.20);
        ctx.lineTo(w * 0.50, h * 0.80);
        ctx.lineTo(w * 0.78, h * 0.20);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.14);
        ctx.lineTo(w * 0.64, h * 0.38);
        ctx.lineTo(w * 0.50, h * 0.56);
        ctx.lineTo(w * 0.36, h * 0.38);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, transparent: true, roughness: 0.65, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_horde;
        const g = rHex(applied.accentColor, p.ember);
        if (matByName.mat_troll_skin) matByName.mat_troll_skin.color.set(p.skin);
        if (matByName.mat_troll_cloth) matByName.mat_troll_cloth.color.set(p.cloth);
        if (matByName.mat_troll_leather) matByName.mat_troll_leather.color.set(p.leather);
        if (matByName.mat_troll_iron) matByName.mat_troll_iron.color.set(p.iron);
        if (matByName.mat_troll_brass) matByName.mat_troll_brass.color.set(p.brass);
        if (matByName.mat_troll_wood) matByName.mat_troll_wood.color.set(p.wood);
        if (matByName.mat_troll_horn) matByName.mat_troll_horn.color.set(p.horn);
        if (matByName.mat_troll_hair) matByName.mat_troll_hair.color.set(p.hair);
        if (matByName.mat_troll_ember) {
            matByName.mat_troll_ember.color.set(g);
            setDayEmissive(matByName.mat_troll_ember, g, 0.32);
            setNightEmissive(matByName.mat_troll_ember, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.076 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);

    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, pelvisD, 0.044 * S, 2, 2.3, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matLeather));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const jerkinGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.92, { clearance: 0.014 * S, thickness: 0.018 * S, openFrontDeg: 28, lapelFlare: 0.014 * S, hemFlare: 0.022 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('siege_jerkin', jerkinGeo, matLeather)));
    jerkinGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.90, { isArmorPlate: true, clearance: 0.010 * S, thickness: 0.020 * S }), 0.10);
    const cuirass = markNamedPart(makeMesh('siege_cuirass', cuirassGeo, matIron));
    cuirass.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirass);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('siege_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.078 * S, 0.030 * S, 0.012 * S, 2, 2.4), 0.12);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.044 * S, 0.038 * S, 0.022 * S, 0.009 * S, 2, 2.5);
    const buckleGem = makeMesh('belt_ember_gem', buckleGemGeo, matEmber, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.014 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const fauldFrontGeo = makeRoundedBox(pelvisW * 0.46, 0.21 * S, 0.028 * S, 0.009 * S, 2, 2.4, 0.86);
    const fauldFront = markNamedPart(makeMesh('loincloth_front', fauldFrontGeo, matCloth));
    fauldFront.position.set(0, -0.085 * S, pelvisD * 0.5 + 0.016 * S);
    fauldFront.rotation.x = -0.10;
    trunk.hipsPivot.add(fauldFront);
    fauldFrontGeo.dispose();
    mountSurfaceDecal('fauld_sigil_decal', fauldFront, matDecalFauld, [pelvisW * 0.34, 0.14 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.hipsPivot
    });

    const fauldBackGeo = makeRoundedBox(pelvisW * 0.52, 0.18 * S, 0.024 * S, 0.008 * S, 2, 2.4, 0.90);
    const fauldBack = makeMesh('loincloth_back', fauldBackGeo, matCloth);
    fauldBack.position.set(0, -0.07 * S, -(pelvisD * 0.5 + 0.014 * S));
    fauldBack.rotation.x = 0.12;
    trunk.hipsPivot.add(fauldBack);
    fauldBackGeo.dispose();

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.shoulderHalfW * 0.58, L.torsoH * 0.93, 0],
        [-hipSlice.rx * 0.92, 0.09 * S, 0],
        { mode: 'cross_chest', clearance: 0.024 * S, strapWidth: 0.052 * S, strapThick: 0.014 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('bandolier_strap', strapGeo, matLeather)));
    strapGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.11 * S, -Math.PI * 0.34, 0.020 * S);
    const pouchGeo = makeRoundedBox(0.088 * S, 0.096 * S, 0.056 * S, 0.016 * S, 2, 2.3, 0.94);
    const pouchMesh = markNamedPart(makeMesh('bandolier_pouch', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.set(0.08, -0.82, -0.06);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.032 * S, 0.028 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    const pouchClasp = makeMesh('bandolier_pouch_clasp', pouchClaspGeo, matBrass);
    pouchClasp.position.set(0, 0.008 * S, 0.026 * S);
    pouchMesh.add(pouchClasp);
    pouchClaspGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.015 * S, -pelvisD * 0.44], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-24, 24], y: [-35, 35] }
    });
    const tailRig = makeSkinnedTube(
        'troll_tail',
        [[0, 0, 0.04 * S], [0, -0.03 * S, -0.09 * S], [0, -0.07 * S, -0.21 * S], [0, -0.04 * S, -0.32 * S]],
        [0.048 * S, 0.040 * S, 0.028 * S, 0.016 * S],
        matSkin,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 14, radialSeg: 10 }
    );
    for (let i = 0; i < tailRig.bones.length; i++) {
        registerJoint(tailRig.bones[i], { role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 20], y: [-28, 28] } });
    }
    const tailRingGeo = makeLatheProfile([[0.032 * S, -0.014 * S], [0.044 * S, -0.014 * S], [0.044 * S, 0.014 * S], [0.032 * S, 0.014 * S], [0.032 * S, -0.014 * S]], 12);
    const tailRing = makeMesh('tail_iron_ring', tailRingGeo, matIron);
    tailRing.rotation.x = Math.PI * 0.5;
    tailRing.position.set(0, -0.01 * S, -0.06 * S);
    tailRig.bones[1].add(tailRing);
    tailRingGeo.dispose();

    const backZ = -(L.torsoD * 0.5 + 0.036 * S);
    const backBaseY = trunk.toUpperTorsoY(L.torsoH * 0.62);
    const backFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.26 * S, 0.056 * S, 0.014 * S, 2, 2.3), 0.10);
    const backFrame = markNamedPart(makeMesh('back_siege_frame', backFrameGeo, matIron));
    backFrame.position.set(0, backBaseY, backZ);
    trunk.upperTorsoHost.add(backFrame);
    backFrameGeo.dispose();

    const drumGeo = makeLatheProfile([
        [0, -L.drumLen * 0.5],
        [L.rDrum * 0.90, -L.drumLen * 0.5],
        [L.rDrum, -L.drumLen * 0.25],
        [L.rDrum * 1.04, 0],
        [L.rDrum, L.drumLen * 0.25],
        [L.rDrum * 0.90, L.drumLen * 0.5],
        [0, L.drumLen * 0.5]
    ], 16);
    const drumMesh = markNamedPart(makeMesh('back_war_drum', drumGeo, matWood));
    drumMesh.rotation.z = Math.PI * 0.5;
    drumMesh.position.set(0, backBaseY - 0.02 * S, backZ - 0.075 * S);
    trunk.upperTorsoHost.add(drumMesh);
    drumGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rimGeo = makeLatheProfile([
            [L.rDrum * 0.84, -0.016 * S],
            [L.rDrum * 1.02, -0.016 * S],
            [L.rDrum * 1.02, 0.016 * S],
            [L.rDrum * 0.84, 0.016 * S],
            [L.rDrum * 0.84, -0.016 * S]
        ], 16);
        const rim = makeMesh(`back_drum_rim_${tag}`, rimGeo, matBrass);
        rim.rotation.z = Math.PI * 0.5;
        rim.position.set(sgn * (L.drumLen * 0.44), backBaseY - 0.02 * S, backZ - 0.075 * S);
        trunk.upperTorsoHost.add(rim);
        rimGeo.dispose();

        const capGeo = new THREE.CylinderGeometry(L.rDrum * 0.84, L.rDrum * 0.84, 0.018 * S, 16);
        const cap = makeMesh(`back_drum_head_${tag}`, capGeo, matHorn);
        cap.rotation.z = Math.PI * 0.5;
        cap.position.set(sgn * (L.drumLen * 0.49), backBaseY - 0.02 * S, backZ - 0.075 * S);
        trunk.upperTorsoHost.add(cap);
        capGeo.dispose();
        mountSurfaceDecal(`drum_hide_decal_${tag}`, cap, matDecalDrum, [L.rDrum * 1.50, L.rDrum * 1.50], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045, parent: trunk.upperTorsoHost
        });

        makeStrutBetween(`back_brace_${tag}`,
            [sgn * 0.095 * S, backBaseY + 0.08 * S, backZ + 0.02 * S],
            [sgn * 0.105 * S, backBaseY - 0.02 * S, backZ - 0.06 * S],
            [0.014 * S, 0.014 * S], matIron, { embed: 0.016 * S, parent: trunk.upperTorsoHost }
        );

        const spikeGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.012 * S, 0.075 * S], [0, 0.135 * S]], 8);
        const spike = makeMesh(`back_trophy_spike_${tag}`, spikeGeo, matIron);
        spike.position.set(sgn * 0.095 * S, backBaseY + 0.11 * S, backZ - 0.01 * S);
        spike.rotation.set(-0.22, 0, -sgn * (0.28 + rand() * 0.05));
        trunk.upperTorsoHost.add(spike);
        spikeGeo.dispose();
    }

    const brazierGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.072 * S, 0.045 * S], [0.078 * S, 0.088 * S],
        [0.062 * S, 0.088 * S], [0.054 * S, 0.042 * S], [0, 0.036 * S]
    ], 14);
    const brazier = markNamedPart(makeMesh('back_brazier_cup', brazierGeo, matIron));
    brazier.position.set(0, backBaseY + 0.085 * S, backZ - 0.045 * S);
    trunk.upperTorsoHost.add(brazier);
    brazierGeo.dispose();

    const emberGeo = makeLatheProfile([[0, 0], [0.052 * S, 0.012 * S], [0.036 * S, 0.048 * S], [0, 0.062 * S]], 10);
    const emberMesh = makeMesh('back_brazier_embers', emberGeo, matEmber, false);
    emberMesh.position.set(0, backBaseY + 0.125 * S, backZ - 0.045 * S);
    trunk.upperTorsoHost.add(emberMesh);
    emberGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(L.rNeck * 0.94, L.rNeck * 1.06, 0.12 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const gorgetGeo = makeLatheProfile([
        [L.rNeck * 1.05, 0], [L.rNeck * 1.62, 0], [L.rNeck * 1.54, 0.048 * S],
        [L.rNeck * 1.16, 0.056 * S], [L.rNeck * 1.05, 0.042 * S], [L.rNeck * 1.05, 0]
    ], 16);
    const gorget = markNamedPart(makeMesh('iron_gorget_collar', gorgetGeo, matIron));
    gorget.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.025 * S), 0);
    trunk.upperTorsoHost.add(gorget);
    gorgetGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: emberHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -rEye * 0.22 });
    }

    const faceRes = buildHumanoidFacialFeatures(
        headMesh, trunk.headPivot,
        { skin: matSkin, teeth: matHorn },
        { headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle }
    );

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const earRoot = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.012 * S);
        const earPivot = mountPivotAtLocal(`ear_${tag}_pivot`, trunk.headPivot, [earRoot[0], earRoot[1] + L.headCenterY, earRoot[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['z', 'y'], limitsDeg: { z: [-18, 18], y: [-15, 15] }
        });
        const earGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * 0.055 * S, 0.015 * S, -0.012 * S], [sgn * 0.115 * S, 0.042 * S, -0.032 * S]],
            [0.034 * S, 0.024 * S, 0.008 * S],
            10, 8, { profile: 'blade_lock', aspect: 0.62, normalHint: [0, 0, 1] }
        );
        earPivot.add(makeMesh(`ear_${tag}`, earGeo, matSkin));
        earGeo.dispose();
        if (tag === 'r') {
            const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 14);
            const earRing = makeMesh('ear_ring_r', ringGeo, matBrass);
            earRing.position.set(-0.072 * S, 0.004 * S, -0.016 * S);
            earRing.rotation.y = Math.PI * 0.35;
            earPivot.add(earRing);
            ringGeo.dispose();
        }
    }

    if (headgearStyle === 'war_helm') {
        const helmCfg = { style: 'combat_helm', faceOpenHalfWDeg: 58, faceTopElevDeg: 24, crownRidge: 0.018 * S, browPeak: 0.022 * S, expand: 1.07 };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('siege_war_helm', helmGeo, matIron));
        helmMesh.position.set(0, L.headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const crestPt0 = evalVinylHeadPoint(L.headH, 0, 44, 0.034 * S);
        const crestPt1 = evalVinylHeadPoint(L.headH, 0, 82, 0.048 * S);
        const crestPt2 = evalVinylHeadPoint(L.headH, 180, 56, 0.038 * S);
        const crestGeo = makeTaperedTube(
            [
                [crestPt0[0], crestPt0[1] + L.headCenterY, crestPt0[2]],
                [crestPt1[0], crestPt1[1] + L.headCenterY, crestPt1[2]],
                [crestPt2[0], crestPt2[1] + L.headCenterY, crestPt2[2]]
            ],
            [0.016 * S, 0.026 * S, 0.014 * S],
            12, 8, { profile: 'blade_lock', widthHint: [1, 0, 0] }
        );
        trunk.headPivot.add(makeMesh('helm_crest_ridge', crestGeo, matBrass));
        crestGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hBase = evalVinylHeadPoint(L.headH, sgn * 56, 36, 0.012 * S);
            const hPts = sgn > 0
                ? [[0, 0, 0], [sgn * 0.065 * S, 0.042 * S, 0.030 * S], [sgn * 0.105 * S, 0.115 * S, 0.056 * S]]
                : [[0, 0, 0], [sgn * 0.056 * S, 0.032 * S, 0.024 * S], [sgn * 0.072 * S, 0.058 * S, 0.034 * S]];
            const hRadii = sgn > 0 ? [0.034 * S, 0.022 * S, 0.007 * S] : [0.034 * S, 0.024 * S, 0.016 * S];
            const hornGeo = makeTaperedTube(hPts, hRadii, 10, 10);
            const hornMesh = markNamedPart(makeMesh(`helm_horn_${tag}`, hornGeo, matHorn));
            hornMesh.position.set(hBase[0], hBase[1] + L.headCenterY, hBase[2]);
            trunk.headPivot.add(hornMesh);
            hornGeo.dispose();
        }
    } else if (headgearStyle === 'mohawk_crest') {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        hair.group.position.set(0, L.headCenterY, 0);
        trunk.headPivot.add(hair.group);

        const browGeo = makeLatheProfile([
            [L.headRx * 0.94, 0], [L.headRx * 1.07, 0], [L.headRx * 1.07, 0.042 * S],
            [L.headRx * 0.94, 0.042 * S], [L.headRx * 0.94, 0]
        ], 20);
        const browBand = markNamedPart(makeMesh('war_brow_band', browGeo, matIron));
        browBand.position.set(0, L.headCenterY + L.headH * 0.16, 0);
        trunk.headPivot.add(browBand);
        browGeo.dispose();

        for (const az of [-28, 0, 28]) {
            const sp = evalVinylHeadPoint(L.headH, az, 22, 0.022 * S);
            const studGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0, 0.026 * S]], 8);
            const stud = makeMesh(`brow_stud_${az < 0 ? 'r' : az > 0 ? 'l' : 'c'}`, studGeo, matBrass);
            stud.position.set(sp[0], sp[1] + L.headCenterY, sp[2]);
            stud.rotation.set(Math.PI * 0.42, (az * Math.PI) / 180, 0);
            trunk.headPivot.add(stud);
            studGeo.dispose();
        }
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'topknot', matHair, { claspMat: matBrass });
        hair.group.position.set(0, L.headCenterY, 0);
        trunk.headPivot.add(hair.group);

        const crownGeo = makeLatheProfile([
            [L.headRx * 0.92, 0], [L.headRx * 1.08, 0], [L.headRx * 1.11, 0.056 * S],
            [L.headRx * 0.96, 0.056 * S], [L.headRx * 0.92, 0]
        ], 20);
        const crown = markNamedPart(makeMesh('iron_war_crown', crownGeo, matIron));
        crown.position.set(0, L.headCenterY + L.headH * 0.18, 0);
        trunk.headPivot.add(crown);
        crownGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hBase = evalVinylHeadPoint(L.headH, sgn * 50, 34, 0.016 * S);
            const hornGeo = makeTaperedTube(
                [[0, 0, 0], [sgn * 0.072 * S, 0.056 * S, 0.036 * S], [sgn * 0.125 * S, 0.145 * S, 0.068 * S]],
                [0.036 * S, 0.024 * S, 0.008 * S],
                12, 10
            );
            const horn = markNamedPart(makeMesh(`crown_horn_${tag}`, hornGeo, matHorn));
            horn.position.set(hBase[0], hBase[1] + L.headCenterY, hBase[2]);
            trunk.headPivot.add(horn);
            hornGeo.dispose();
        }
        const cPt = evalVinylHeadPoint(L.headH, 0, 32, 0.026 * S);
        const cSpikeGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.012 * S, 0.065 * S], [0, 0.11 * S]], 8);
        const cSpike = makeMesh('crown_center_spike', cSpikeGeo, matBrass);
        cSpike.position.set(cPt[0], cPt[1] + L.headCenterY, cPt[2]);
        cSpike.rotation.x = 0.25;
        trunk.headPivot.add(cSpike);
        cSpikeGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.072 * S, rJoint: 0.060 * S, rEnd: 0.052 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepBandGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.36, yEndFrac: 0.62, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`arm_band_${side}`, bicepBandGeo, matIron));
        bicepBandGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.88, clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matIron)));
        bracerGeo.dispose();

        for (let k = 0; k < 2; k++) {
            const spGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0, 0.044 * S]], 8);
            const sp = makeMesh(`bracer_spike_${side}_${k + 1}`, spGeo, matBrass);
            sp.position.set(sgn * 0.066 * S, -(0.07 + k * 0.068) * S, -0.012 * S);
            sp.rotation.z = -sgn * Math.PI * 0.5;
            arm.lowerAttachFrame.add(sp);
            spGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.12 });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.018 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0],
                { role: 'pauldron_hinge', order: 'XYZ', axes: ['z'], limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] } }
            );
            const pW = 0.145 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.155 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.026 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.028 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const spikeCount = side === 'l' ? 2 : 1;
            for (let sIdx = 0; sIdx < spikeCount; sIdx++) {
                const sGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.010 * S, 0.052 * S], [0, 0.098 * S]], 8);
                const sMesh = makeMesh(`pauldron_spike_${side}_${sIdx + 1}`, sGeo, matBrass);
                sMesh.position.set(sgn * (pW * 0.38 + sIdx * 0.024 * S), 0.058 * S - sIdx * 0.018 * S, (sIdx - 0.5) * 0.042 * S);
                sMesh.rotation.z = -sgn * (0.52 + sIdx * 0.24);
                pPivot.add(sMesh);
                sGeo.dispose();
            }

            if (pauldronsTier >= 3) {
                const tierGeo = bakeConvexEdgeHighlight(makeRoundedBox(pW * 0.72, 0.036 * S, pH * 0.76, 0.010 * S, 2, 2.3), 0.12);
                const tierMesh = makeMesh(`pauldron_tier3_plate_${side}`, tierGeo, matBrass);
                tierMesh.position.set(sgn * (pW * 0.24), 0.068 * S, 0);
                tierMesh.rotation.z = -sgn * 0.38;
                pPivot.add(tierMesh);
                tierGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.078 * S, rJoint: 0.064 * S, rEnd: 0.054 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.082 * S, 0.044 * S, 0.016 * S, 2, 2.4), 0.12);
        const kneeMesh = makeMesh(`kneepad_${side}`, kneeGeo, matIron);
        kneeMesh.position.set(0, -0.024 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matIron, hardware: matBrass }, { leg, soleH: L.soleH, hasToeCap: true, hasBuckle: true, scale: S });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), -(L.torsoD * 0.5 + 0.14 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, -0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.02 * S, 0.11 * S], [0, 0, 0], {
            accepts: ['vfx_breath']
        });
    }

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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