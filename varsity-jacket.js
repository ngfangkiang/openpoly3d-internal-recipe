// Asset: varsity_jacket | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (cape_gear) | Rig: aquatic_flyer | Style: vinyl_chibi

export const meta = {
    id: 'varsity_jacket',
    name: 'Varsity Jacket',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'cloth_drape', 'varsity_apparel'],
    sceneTags: ['varsity', 'jacket', 'cape_gear', 'wearable', 'streetwear', 'school_campus', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_gold', options: ['crimson_gold', 'royal_cobalt', 'cyber_panther'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 1, min: 1, max: 3, step: 1 },
        spanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson All-Star', values: { colorway: 'crimson_gold', pauldronsTier: 1, spanRatio: 1.0, foldAmount: 0.0, hasRibbon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cropped Cobalt', values: { colorway: 'royal_cobalt', pauldronsTier: 1, spanRatio: 0.85, foldAmount: 0.6, hasRibbon: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Captain Mantle', values: { colorway: 'crimson_gold', pauldronsTier: 3, spanRatio: 1.25, foldAmount: 0.0, hasRibbon: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Cyber Panther Night', values: { colorway: 'cyber_panther', pauldronsTier: 2, spanRatio: 1.1, foldAmount: 0.2, hasRibbon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Sideline Drape', values: { colorway: 'royal_cobalt', pauldronsTier: 2, spanRatio: 0.95, foldAmount: 0.4, hasRibbon: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'golden_aegis_wings', 'golden_ui_trophy', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        makeRoundedBox, makeTaperedTube, makeLatheProfile, makeCurvedPatch,
        makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_gold', 'royal_cobalt', 'cyber_panther'], 'crimson_gold');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const spanRatio = clamp(options.spanRatio, 0.85, 1.25, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasRibbon = options.hasRibbon !== undefined ? Boolean(options.hasRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, spanRatio, foldAmount, hasRibbon, nightMode, scale: S });

    const PALETTES = {
        crimson_gold: { wool: '#C93B4B', leather: '#FFF6E5', rib: '#3A414A', stripe: '#E6B84C', metal: '#D4A24C', core: '#FF9E2C' },
        royal_cobalt: { wool: '#2F6FD6', leather: '#EEF5FB', rib: '#252A34', stripe: '#FFF6E5', metal: '#B8C4D0', core: '#00E5FF' },
        cyber_panther: { wool: '#2E333B', leather: '#525964', rib: '#1F2430', stripe: '#FF3B6B', metal: '#8E99A8', core: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_gold;
    const coreHex = resolveHex(options.accentColor, pal.core);

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const L = strictLayout({
        S,
        collarHalfW: Math.max(0.22 * S, (clr.collarHalfW || 0.21) * S),
        collarY: Math.max(0.08 * S, (clr.shoulderArchLiftY || 0.07) * S),
        mountZ: Math.max(0.024 * S, (clr.mountZ || 0.02) * S),
        backClearZ: Math.max(0.044 * S, (clr.backClearZ || 0.04) * S),
        jacketW: Math.max(0.46 * S, (clr.collarHalfW || 0.21) * 2.15 * S) * (0.92 + spanRatio * 0.08),
        jacketH: 0.56 * S * spanRatio,
        sleeveLen: 0.44 * S * spanRatio,
        rSleeveTop: 0.056 * S,
        rSleeveMid: 0.048 * S,
        rSleeveBot: 0.038 * S,
        rCuff: 0.040 * S,
        rStud: 0.011 * S
    });

    const matWool = makeMat('mat_varsity_wool', 'primary_surface', {
        color: pal.wool, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_varsity_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matRib = makeMat('mat_varsity_rib', 'cloth_accent', {
        color: pal.rib, roughness: 0.82, metalness: 0.02, microKind: 'cloth'
    });
    const matStripe = makeMat('mat_varsity_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.78, metalness: 0.04, microKind: 'cloth'
    });
    const matMetal = makeMat('mat_varsity_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matCore = makeMat('mat_varsity_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matBackDecal = makeCanvasDecal('mat_varsity_back_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.rib;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.48, w * 0.40, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.lineWidth = 14;
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.stroke();
        ctx2d.fillStyle = pal.leather;
        ctx2d.font = 'bold 120px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('V', w * 0.5, h * 0.45, w * 0.55);
        ctx2d.fillStyle = coreHex;
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.fillText('CHAMPS 86', w * 0.5, h * 0.82, w * 0.72);
    }, {
        width: 512, height: 512, roughness: 0.55, metalness: 0.05,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.20,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('mat_varsity_patch_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = pal.leather;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = pal.rib;
        ctx2d.font = 'bold 110px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('86', w * 0.5, h * 0.52, w * 0.70);
    }, {
        width: 256, height: 256, roughness: 0.62, metalness: 0.04
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_gold;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_varsity_wool) matByName.mat_varsity_wool.color.set(p.wool);
        if (matByName.mat_varsity_leather) matByName.mat_varsity_leather.color.set(p.leather);
        if (matByName.mat_varsity_rib) matByName.mat_varsity_rib.color.set(p.rib);
        if (matByName.mat_varsity_stripe) matByName.mat_varsity_stripe.color.set(p.stripe);
        if (matByName.mat_varsity_metal) matByName.mat_varsity_metal.color.set(p.metal);
        if (matByName.mat_varsity_core) {
            matByName.mat_varsity_core.color.set(c);
            setDayEmissive(matByName.mat_varsity_core, c, 0.28);
            setNightEmissive(matByName.mat_varsity_core, c, 1.45);
        }
    });

    // 1. Rigid Collar & Shoulder Yoke Clasp Pivot (Zeroed Rest Pose)
    const collarClaspPivot = markNamedPart(makeBonePivot('collar_clasp_pivot', animGroup, [0, L.collarY, L.mountZ], {
        role: 'collar_clasp', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-5, 10] }
    }));
    const collarHost = makeBoneOffset(collarClaspPivot, 'collar_clasp_offset', [foldAmount * 0.08, 0, 0], [0, 0, 0], { isPreview: true });

    const mountPad = markNamedPart(makeMesh('varsity_mount_pad', makeRoundedBox(0.18 * S, 0.12 * S, 0.028 * S, 0.010 * S, 2, 2.4), matLeather));
    mountPad.position.set(0, -0.04 * S, 0.008 * S);
    collarHost.add(mountPad);

    const yokeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(L.collarHalfW * 2.05, 0.14 * S, 0.026 * S, 1.6, 0.6, { oval: 0.45 }), 0.10);
    const shoulderYoke = markNamedPart(makeMesh('varsity_shoulder_yoke', yokeGeo, matLeather));
    shoulderYoke.rotation.x = 0.22;
    shoulderYoke.position.set(0, -0.01 * S, L.backClearZ + 0.008 * S);
    collarHost.add(shoulderYoke);

    const collarPts = [
        [-L.collarHalfW * 0.86, 0.012 * S, L.backClearZ - 0.006 * S],
        [-L.collarHalfW * 0.52, 0.042 * S, L.backClearZ + 0.014 * S],
        [0, 0.052 * S, L.backClearZ + 0.024 * S],
        [L.collarHalfW * 0.52, 0.042 * S, L.backClearZ + 0.014 * S],
        [L.collarHalfW * 0.86, 0.012 * S, L.backClearZ - 0.006 * S]
    ];
    const collarRibMesh = markNamedPart(makeMesh('varsity_collar_rib', makeTaperedTube(collarPts, [0.022 * S, 0.026 * S, 0.028 * S, 0.026 * S, 0.022 * S], 14, 8), matRib));
    collarHost.add(collarRibMesh);

    const collarStripePts = collarPts.map((pt) => [pt[0], pt[1] + 0.008 * S, pt[2] + 0.009 * S]);
    const collarStripeMesh = makeMesh('varsity_collar_stripe', makeTaperedTube(collarStripePts, 0.010 * S, 14, 6), matStripe);
    collarHost.add(collarStripeMesh);

    const lockerLoop = makeMesh('varsity_locker_loop', makeRoundedBox(0.056 * S, 0.022 * S, 0.016 * S, 0.006 * S, 2, 2.4), matStripe);
    lockerLoop.position.set(0, 0.012 * S, L.backClearZ + 0.032 * S);
    collarHost.add(lockerLoop);

    const claspStrap = makeMesh('varsity_clasp_strap', makeRoundedBox(L.collarHalfW * 1.45, 0.034 * S, 0.022 * S, 0.008 * S, 2, 2.5), matLeather);
    claspStrap.position.set(0, -0.024 * S, L.backClearZ - 0.002 * S);
    const claspBuckle = makeMesh('varsity_clasp_buckle', makeRoundedBox(0.068 * S, 0.052 * S, 0.028 * S, 0.010 * S, 2, 2.6), matMetal);
    claspBuckle.position.set(0, -0.024 * S, L.backClearZ + 0.022 * S);
    collarHost.add(claspStrap, claspBuckle);

    const corePivot = markNamedPart(makeBonePivot('core_pivot', collarHost, [0, -0.024 * S, L.backClearZ + 0.038 * S], {
        role: 'energy_core', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    corePivot.add(makeMesh('varsity_crest_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0))), matCore, false));

    // 2. Decoupled Skinned Varsity Wool Body Shell (cape_pivot -> cape_1..3_bone)
    const capePivot = markNamedPart(makeBonePivot('cape_pivot', collarHost, [0, -0.025 * S, L.backClearZ], {
        role: 'cape_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-8, 35], z: [-12, 12] }
    }));

    const bodySheetGeo = makeSubdividedSheet(L.jacketW, L.jacketH, 0.024 * S, {
        segX: 10, segY: 14,
        topWidthRatio: 0.90,
        bottomWidthRatio: 1.08,
        curveZ: 0.062 * S,
        slopeZ: 0.075 * S,
        pleatAmp: 0.007 * S,
        pleatCount: 4,
        centered: false
    });
    const capeRig = bindAutoSkinByAxis('varsity_wool_body', bodySheetGeo, matWool, {
        boneCount: 3, bonePrefix: 'cape', axis: 'y', invert: true,
        pinRoot: true, parent: capePivot, shadow: true
    });
    capeRig.mesh.receiveShadow = false;
    markNamedPart(capeRig.mesh);

    for (const bone of capeRig.bones) {
        registerJoint(bone, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'z'], limitsDeg: { x: [-12, 75], z: [-20, 20] }
        });
    }

    const bone1 = capeRig.bones[0];
    const bone2 = capeRig.bones[1] || bone1;
    const bone3 = capeRig.bones[2] || bone2;

    // Upper-back championship shield bezel + 512px varsity decal on bone1
    const backShieldBezel = markNamedPart(makeMesh(
        'varsity_back_shield_bezel',
        makeRoundedBox(0.24 * S, 0.25 * S, 0.022 * S, 0.016 * S, 2, 2.5),
        matLeather
    ));
    backShieldBezel.position.set(0, -L.jacketH * 0.22, 0.032 * S);
    bone1.add(backShieldBezel);

    mountSurfaceDecal('varsity_back_emblem_decal', backShieldBezel, matBackDecal, [0.19 * S, 0.20 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: bone1
    });

    // Left (-X) & Right (+X) folded placket rails, snap buttons & slanted welt pockets
    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const placket = markNamedPart(makeMesh(
            `varsity_placket_${side}`,
            makeRoundedBox(0.036 * S, L.jacketH * 0.42, 0.022 * S, 0.008 * S, 2, 2.5),
            matRib
        ));
        placket.position.set(sgn * (L.jacketW * 0.43), -L.jacketH * 0.22, 0.024 * S);
        bone1.add(placket);

        for (let i = 0; i < 2; i++) {
            const stud = makeMesh(`varsity_snap_${side}_${i + 1}`, studGeo, matMetal);
            stud.position.set(sgn * (L.jacketW * 0.43), -L.jacketH * (0.14 + i * 0.14), 0.038 * S);
            bone1.add(stud);
        }

        const weltPocket = markNamedPart(makeMesh(
            `varsity_welt_pocket_${side}`,
            makeRoundedBox(0.11 * S, 0.032 * S, 0.022 * S, 0.008 * S, 2, 2.5),
            matLeather
        ));
        weltPocket.rotation.z = sgn * 0.32;
        weltPocket.position.set(sgn * (L.jacketW * 0.28), -L.jacketH * 0.08, 0.036 * S);
        bone2.add(weltPocket);
    }

    // Bottom striped rib-knit waist hem band on bone3
    const hemBase = markNamedPart(makeMesh(
        'varsity_hem_rib_band',
        makeRoundedBox(L.jacketW * 0.96, 0.064 * S, 0.030 * S, 0.012 * S, 2, 2.5),
        matRib
    ));
    hemBase.position.set(0, -L.jacketH * 0.14, 0.042 * S);
    const hemStripe = makeMesh(
        'varsity_hem_stripe_band',
        makeRoundedBox(L.jacketW * 0.98, 0.022 * S, 0.038 * S, 0.006 * S, 2, 2.5),
        matStripe
    );
    hemStripe.position.set(0, -L.jacketH * 0.14, 0.046 * S);
    bone3.add(hemBase, hemStripe);

    // 3. Bifurcated Hem Corners (cape_hem_l_bone on -X, cape_hem_r_bone on +X)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const hemBone = markNamedPart(makeBonePivot(
            `cape_hem_${side}_bone`,
            bone2,
            [sgn * (L.jacketW * 0.44), -L.jacketH * 0.22, 0.038 * S],
            {
                role: 'cloth_hem_corner', kind: 'skinned_bone', order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: side === 'l' ? { x: [-10, 45], z: [-25, 15] } : { x: [-10, 45], z: [-15, 25] }
            }
        ));
        const hemTab = makeMesh(
            `varsity_hem_tab_${side}`,
            makeRoundedBox(0.082 * S, 0.056 * S, 0.026 * S, 0.010 * S, 2, 2.5),
            matLeather
        );
        const hemSnap = makeMesh(`varsity_hem_snap_${side}`, studGeo, matMetal);
        hemSnap.position.set(sgn * 0.015 * S, 0, 0.016 * S);
        hemBone.add(hemTab, hemSnap);
    }

    // 4. Contrasting Leather Varsity Sleeves (-X = Left 'l', +X = Right 'r')
    const cuffBaseGeo = makeLatheProfile([
        [0, 0], [L.rCuff * 0.96, 0], [L.rCuff * 1.04, 0.058 * S], [0, 0.058 * S]
    ], 14);
    const cuffStripeGeo = makeLatheProfile([
        [0, 0.018 * S], [L.rCuff * 1.08, 0.018 * S], [L.rCuff * 1.08, 0.040 * S], [0, 0.040 * S]
    ], 14);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const sleevePivot = markNamedPart(makeBonePivot(
            `sleeve_${side}_pivot`,
            collarHost,
            [sgn * (L.collarHalfW * 0.92), -0.022 * S, L.backClearZ + 0.020 * S],
            {
                role: 'WingShoulder', kind: 'skinned_bone', order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: side === 'l' ? { x: [-10, 45], z: [-35, 15] } : { x: [-10, 45], z: [-15, 35] }
            }
        ));
        const sleeveHost = makeBoneOffset(
            sleevePivot,
            `sleeve_${side}_offset`,
            [0.06 + foldAmount * 0.10, 0, sgn * (0.14 - foldAmount * 0.18)],
            [0, 0, 0],
            { isPreview: true }
        );

        const shoulderCap = markNamedPart(makeMesh(
            `sleeve_shoulder_cap_${side}`,
            makeRoundedBox(0.095 * S, 0.092 * S, 0.086 * S, 0.026 * S, 2, 2.5),
            matLeather
        ));
        shoulderCap.position.set(sgn * 0.012 * S, -0.010 * S, 0.008 * S);

        const pipingRing = makeMesh(
            `sleeve_piping_${side}`,
            makeRoundedBox(0.024 * S, 0.098 * S, 0.092 * S, 0.008 * S, 2, 2.5),
            matStripe
        );
        pipingRing.position.set(-sgn * 0.024 * S, -0.010 * S, 0.008 * S);

        const armPts = [
            [0, -0.02 * S, 0.008 * S],
            [sgn * 0.032 * S, -L.sleeveLen * 0.48, 0.032 * S],
            [sgn * 0.018 * S, -L.sleeveLen * 0.92, 0.052 * S]
        ];
        const armTube = markNamedPart(makeMesh(
            `sleeve_leather_arm_${side}`,
            makeTaperedTube(armPts, [L.rSleeveTop, L.rSleeveMid, L.rSleeveBot], 12, 10),
            matLeather
        ));

        const elbowPatch = makeMesh(
            `sleeve_elbow_patch_${side}`,
            makeRoundedBox(0.046 * S, 0.088 * S, 0.028 * S, 0.012 * S, 2, 2.5),
            matWool
        );
        elbowPatch.position.set(sgn * 0.044 * S, -L.sleeveLen * 0.48, 0.058 * S);

        const cuffBase = markNamedPart(makeMesh(`sleeve_cuff_base_${side}`, cuffBaseGeo, matRib));
        cuffBase.position.set(sgn * 0.018 * S, -L.sleeveLen * 0.98, 0.052 * S);

        const cuffStripe = makeMesh(`sleeve_cuff_stripe_${side}`, cuffStripeGeo, matStripe);
        cuffStripe.position.set(sgn * 0.018 * S, -L.sleeveLen * 0.98, 0.052 * S);

        sleeveHost.add(shoulderCap, pipingRing, armTube, elbowPatch, cuffBase, cuffStripe);
    }

    // 5. Optional Asymmetric Championship Ribbon & Number Patch (hasRibbon === true)
    if (hasRibbon) {
        const ribbonLPivot = markNamedPart(makeBonePivot(
            'ribbon_l_pivot',
            collarHost,
            [-L.collarHalfW * 0.62, -0.032 * S, L.backClearZ + 0.036 * S],
            {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
                axes: ['x', 'z'], limitsDeg: { x: [-10, 55], z: [-25, 25] }
            }
        ));

        const ribbonPts = [
            [0, 0, 0],
            [-0.024 * S, -0.14 * S, 0.028 * S],
            [-0.038 * S, -0.28 * S, 0.048 * S],
            [-0.022 * S, -0.42 * S, 0.064 * S]
        ];
        const ribbonRig = makeSkinnedTube('championship_ribbon_l', ribbonPts, [0.022 * S, 0.026 * S, 0.028 * S, 0.018 * S], matStripe, {
            boneCount: 3, bonePrefix: 'ribbon_l', parent: ribbonLPivot,
            pinRoot: true, profile: 'ribbon', aspect: 1.5, normalHint: [0, 0, 1]
        });
        markNamedPart(ribbonRig.mesh);
        for (const rBone of ribbonRig.bones) {
            registerJoint(rBone, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
                axes: ['x', 'z'], limitsDeg: { x: [-10, 55], z: [-25, 25] }
            });
        }

        const rosetteGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.038 * S, 0], [0.042 * S, 0.016 * S], [0.026 * S, 0.022 * S], [0, 0.022 * S]
        ], 12));
        const rosette = markNamedPart(makeMesh('championship_rosette_l', rosetteGeo, matMetal));
        rosette.rotation.x = Math.PI * 0.5;
        rosette.position.set(0, 0, 0.006 * S);
        ribbonLPivot.add(rosette);

        const medalCore = makeMesh('championship_medal_gem_l', makeRoundedBox(0.026 * S, 0.026 * S, 0.018 * S, 0.006 * S, 2, 2.5), matCore, false);
        medalCore.position.set(0, 0, 0.022 * S);
        ribbonLPivot.add(medalCore);

        const patchBezel = markNamedPart(makeMesh(
            'varsity_number_patch_bezel',
            makeRoundedBox(0.088 * S, 0.088 * S, 0.020 * S, 0.010 * S, 2, 2.5),
            matLeather
        ));
        patchBezel.position.set(L.jacketW * 0.25, -L.jacketH * 0.16, 0.032 * S);
        bone1.add(patchBezel);

        mountSurfaceDecal('varsity_number_patch_decal', patchBezel, matPatchDecal, [0.068 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: bone1
        });
    }

    // 6. Mandatory Socket & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });

    addCollider({
        name: 'col_varsity_collar', type: 'box', parentNode: collarClaspPivot,
        center: [0, 0, L.backClearZ], halfExtents: [L.collarHalfW, 0.08 * S, 0.06 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_varsity_body', type: 'box', parentNode: capePivot,
        center: [0, -L.jacketH * 0.5, 0.05 * S], halfExtents: [L.jacketW * 0.5, L.jacketH * 0.48, 0.06 * S], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            foldedWidth: Number((L.jacketW).toFixed(4))
        }
    });
}