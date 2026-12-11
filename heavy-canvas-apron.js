// Asset: heavy_canvas_apron | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted artisan waxed-canvas work apron with articulated tool-pouch flap, skinned skirt drape, and selectable X-back/neck harness.

export const meta = {
    id: 'heavy_canvas_apron',
    name: 'Heavy Canvas Apron',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.44, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_torso', 'openable_pouch', 'tool_holster'],
    sceneTags: ['apron', 'wearable', 'canvas', 'workshop', 'blacksmith', 'artisan'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'waxed_olive', options: ['waxed_olive', 'forge_leather', 'indigo_denim'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.25, step: 0.05 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        strapMode: { type: 'select', group: 'structure', default: 'cross_back', options: ['cross_back', 'neck_loop'] },
        hasToolCluster: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Waxed Olive Workshop',
            values: { colorway: 'waxed_olive', fitClearance: 1.0, scale: 1.0, strapMode: 'cross_back', hasToolCluster: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Compact Denim Minimal',
            values: { colorway: 'indigo_denim', fitClearance: 0.9, scale: 0.85, strapMode: 'neck_loop', hasToolCluster: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Forge Master',
            values: { colorway: 'forge_leather', fitClearance: 1.2, scale: 1.15, strapMode: 'cross_back', hasToolCluster: true, openAmount: 0.4, nightMode: false }
        },
        night_or_state: {
            label: 'Night Forge Open Pouch',
            values: { colorway: 'forge_leather', fitClearance: 1.05, scale: 1.0, strapMode: 'cross_back', hasToolCluster: true, openAmount: 0.8, nightMode: true }
        },
        alt_silhouette: {
            label: 'Indigo Neck-Loop Artisan',
            values: { colorway: 'indigo_denim', fitClearance: 1.0, scale: 1.05, strapMode: 'neck_loop', hasToolCluster: true, openAmount: 0.2, nightMode: false }
        }
    },
    relatedAssets: ['artisan_work_gloves', 'blacksmith_tool_roll', 'brass_workshop_goggles', 'carpenter_workbench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeCurvedPatch, makeSubdividedSheet,
        makeTaperedTube, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        bindAutoSkinByAxis, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['waxed_olive', 'forge_leather', 'indigo_denim'], 'waxed_olive');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.25, 1.0);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const strapMode = pick(options.strapMode, ['cross_back', 'neck_loop'], 'cross_back');
    const hasToolCluster = options.hasToolCluster !== undefined ? Boolean(options.hasToolCluster) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, fitClearance, scale: S, strapMode, hasToolCluster, openAmount, nightMode });

    const PALETTES = {
        waxed_olive: { canvas: '#4F5D47', leather: '#6B4226', brass: '#D4A24C', rag: '#C94A38', wood: '#9C6B3F', liner: '#2B2F29', lamp: '#FF9E2C' },
        forge_leather: { canvas: '#5E3A24', leather: '#3B2518', brass: '#C8923E', rag: '#D8C7A8', wood: '#80522D', liner: '#231914', lamp: '#FF8A24' },
        indigo_denim: { canvas: '#344B6E', leather: '#7C4B2A', brass: '#D9AE5F', rag: '#E8DFCA', wood: '#A47244', liner: '#1F2A3B', lamp: '#FFD066' }
    };
    const pal = PALETTES[colorway] || PALETTES.waxed_olive;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'dwarf_veteran'
    });
    const clr = evalWearableClearance('backpack', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const torsoHalfW = (clr.torsoHalfW || 0.21) * S * fitClearance;
    const torsoHalfD = Math.max(0.115, (clr.torsoDepth || 0.25) * 0.5) * S * fitClearance;
    const frontZ = torsoHalfD + 0.018 * S;
    const backZ = torsoHalfD + 0.018 * S;
    const bibTopY = 0.26 * S;
    const waistY = -0.02 * S;
    const bibH = bibTopY - waistY;
    const skirtH = 0.43 * S;
    const bibW = torsoHalfW * 1.36;
    const skirtTopW = torsoHalfW * 2.12;

    const L = strictLayout({
        S,
        fitClearance,
        torsoHalfW,
        torsoHalfD,
        frontZ,
        backZ,
        bibTopY,
        waistY,
        bibH,
        bibMidY: (bibTopY + waistY) * 0.5,
        skirtH,
        hemY: waistY - skirtH,
        bibW,
        skirtTopW,
        canvasThick: 0.014 * S,
        shoulderY: 0.37 * S,
        shoulderX: torsoHalfW * 0.68,
        grommetX: bibW * 0.40,
        grommetY: bibTopY - 0.028 * S,
        waistSideX: torsoHalfW + 0.016 * S,
        rGrommet: 0.014 * S,
        rRivet: 0.0065 * S,
        rRing: 0.022 * S,
        pouchW: 0.165 * S,
        pouchH: 0.155 * S,
        pouchD: 0.044 * S,
        pouchX: -0.095 * S,
        pouchY: waistY - 0.125 * S
    });

    const matCanvas = makeMat('mat_apron_canvas', 'primary_surface', {
        color: pal.canvas, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_apron_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_apron_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRag = makeMat('mat_apron_rag', 'cloth_accent', {
        color: pal.rag, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_apron_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matLiner = makeMat('mat_apron_liner', 'secondary_trim', {
        color: pal.liner, roughness: 0.90, metalness: 0.02, microKind: 'cloth'
    });
    const matLampLens = makeMat('mat_lamp_lens', 'glass_clear', {
        color: '#FFF4D6', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false
    });
    const matLampCore = makeMat('mat_lamp_core', 'emissive_core', {
        color: pal.lamp, roughness: 0.14, metalness: 0.10,
        emissive: pal.lamp, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: pal.lamp, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.lamp, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matMakerPatch = makeCanvasDecal('mat_maker_patch', (ctx, w, h) => {
        ctx.fillStyle = '#5B361D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6C27A';
        ctx.lineWidth = 8;
        ctx.setLineDash([14, 10]);
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.setLineDash([]);
        ctx.strokeStyle = '#3B2110';
        ctx.lineWidth = 5;
        ctx.strokeRect(32, 32, w - 64, h - 64);

        ctx.fillStyle = '#E8C57B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.42, h * 0.17, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillRect(w * 0.48, h * 0.28, w * 0.04, h * 0.28);
        ctx.fillRect(w * 0.40, h * 0.36, w * 0.20, h * 0.06);

        ctx.fillStyle = '#F5DEC0';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('FORGE & LOOM', w * 0.5, h * 0.76, w * 0.78);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('HEAVY DUCK · 18 OZ', w * 0.5, h * 0.88, w * 0.74);
    }, { width: 512, height: 384, roughness: 0.66, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.waxed_olive;
        if (matByName.mat_apron_canvas) matByName.mat_apron_canvas.color.set(p.canvas);
        if (matByName.mat_apron_leather) matByName.mat_apron_leather.color.set(p.leather);
        if (matByName.mat_apron_brass) matByName.mat_apron_brass.color.set(p.brass);
        if (matByName.mat_apron_rag) matByName.mat_apron_rag.color.set(p.rag);
        if (matByName.mat_apron_wood) matByName.mat_apron_wood.color.set(p.wood);
        if (matByName.mat_apron_liner) matByName.mat_apron_liner.color.set(p.liner);
        if (matByName.mat_lamp_core) {
            matByName.mat_lamp_core.color.set(p.lamp);
            setDayEmissive(matByName.mat_lamp_core, p.lamp, 0.18);
            setNightEmissive(matByName.mat_lamp_core, p.lamp, 1.45);
        }
    });

    // ---- 1. Primary Sculpt: Curved Upper Bib + Top Hem + Grommets ----
    const bibGeo = makeCurvedPatch(L.bibW, L.bibH, L.canvasThick, 1.35 / S, 0.22 / S, { segX: 14, segY: 10 });
    const bibMesh = markNamedPart(makeMesh('apron_chest_bib', bibGeo, matCanvas));
    bibMesh.position.set(0, L.bibMidY, L.frontZ);
    animGroup.add(bibMesh);

    const bibTopCurvePts = [];
    for (let i = 0; i <= 8; i++) {
        const u = -1 + (2 * i) / 8;
        const x = u * L.bibW * 0.5;
        const z = L.frontZ - 0.5 * (1.35 / S) * x * x + 0.002 * S;
        bibTopCurvePts.push([x, L.bibTopY - 0.004 * S, z]);
    }
    const bibTopHem = makeMesh('bib_top_hem_binding', makeTaperedTube(bibTopCurvePts, 0.011 * S, 12, 8, { profile: 'strap', aspect: 0.72 }), matLeather);
    animGroup.add(bibTopHem);

    const grommetGeo = new THREE.TorusGeometry(L.rGrommet, 0.0042 * S, 8, 16);
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.15, 0.008 * S, 8);
    rivetGeo.rotateX(Math.PI * 0.5);

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const gx = sgn * L.grommetX;
        const gz = L.frontZ - 0.5 * (1.35 / S) * gx * gx + 0.007 * S;

        const cornerPatch = makeMesh(`bib_corner_patch_${tag}`, makeRoundedBox(0.052 * S, 0.056 * S, 0.012 * S, 0.004 * S, 2, 2.4), matLeather);
        cornerPatch.position.set(gx, L.grommetY, gz - 0.002 * S);
        cornerPatch.rotation.y = -sgn * 0.22;
        animGroup.add(cornerPatch);

        const grommet = markNamedPart(makeMesh(`bib_grommet_${tag}`, grommetGeo, matBrass));
        grommet.position.set(gx, L.grommetY, gz + 0.004 * S);
        grommet.rotation.y = -sgn * 0.22;
        animGroup.add(grommet);
    }

    // ---- 2. Primary Sculpt: Full-Wrap Leather Waistband + Rear Buckle ----
    const waistPts = [];
    const waistSegs = 24;
    for (let i = 0; i <= waistSegs; i++) {
        const ang = (i / waistSegs) * Math.PI * 2;
        const rx = L.torsoHalfW + 0.018 * S;
        const rz = L.torsoHalfD + 0.022 * S;
        waistPts.push([Math.sin(ang) * rx, L.waistY, Math.cos(ang) * rz]);
    }
    const waistbandMesh = markNamedPart(makeMesh(
        'apron_waistband',
        makeTaperedTube(waistPts, 0.018 * S, 28, 8, { profile: 'strap', aspect: 0.35, closed: true }),
        matLeather
    ));
    animGroup.add(waistbandMesh);

    const frontStitchPts = [];
    for (let i = 0; i <= 10; i++) {
        const ang = (-0.42 + (0.84 * i) / 10) * Math.PI;
        frontStitchPts.push([Math.sin(ang) * (L.torsoHalfW + 0.022 * S), L.waistY + 0.012 * S, Math.cos(ang) * (L.torsoHalfD + 0.026 * S)]);
    }
    const waistPiping = makeMesh('waist_brass_piping', makeTaperedTube(frontStitchPts, 0.005 * S, 16, 6), matLeather);
    animGroup.add(waistPiping);

    // ---- 3. Primary Sculpt: Skinned Heavy Canvas Lower Skirt ----
    const skirtPivot = markNamedPart(makeBonePivot('apron_skirt_pivot', animGroup, [0, L.waistY, L.frontZ], {
        role: 'cloth_chain',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-10, 42], z: [-14, 14] }
    }));
    const skirtGeo = makeSubdividedSheet(L.skirtTopW, L.skirtH, L.canvasThick, {
        segX: 14,
        segY: 12,
        topWidthRatio: 1.0,
        bottomWidthRatio: 1.12,
        curveZ: 0.032 * S,
        wrapCurvX: 1.55 / S,
        pleatAmp: 0.007 * S,
        pleatCount: 4,
        centered: false
    });
    const skirtRig = bindAutoSkinByAxis('apron_skirt', skirtGeo, matCanvas, {
        boneCount: 3,
        bonePrefix: 'skirt',
        axis: 'y',
        invert: true,
        pinRoot: true,
        parent: skirtPivot
    });
    skirtRig.mesh.receiveShadow = false;

    const hemTrimPts = [];
    for (let i = 0; i <= 10; i++) {
        const u = -1 + (2 * i) / 10;
        const x = u * (L.skirtTopW * 1.12 * 0.5);
        const z = 0.032 * S - 0.5 * (1.55 / S) * x * x + 0.004 * S;
        hemTrimPts.push([x, -0.02 * S, z]);
    }
    const hemLeatherGuard = makeMesh('skirt_hem_trim', makeTaperedTube(hemTrimPts, 0.010 * S, 14, 6, { profile: 'strap', aspect: 0.6 }), matLeather);
    skirtRig.tipBone.add(hemLeatherGuard);

    // ---- 4. Secondary Sculpt: Chest Pocket + Embossed Maker Patch ----
    const chestPocketW = 0.138 * S;
    const chestPocketH = 0.118 * S;
    const chestPocketD = 0.024 * S;
    const chestPocketY = L.bibMidY + 0.015 * S;
    const chestPocketMesh = markNamedPart(makeMesh(
        'chest_utility_pocket',
        makeRoundedBox(chestPocketW, chestPocketH, chestPocketD, 0.007 * S, 2, 2.4),
        matCanvas
    ));
    chestPocketMesh.position.set(0.012 * S, chestPocketY, L.frontZ + 0.014 * S);
    animGroup.add(chestPocketMesh);

    const chestPocketLip = makeMesh(
        'chest_pocket_leather_lip',
        makeRoundedBox(chestPocketW + 0.008 * S, 0.020 * S, chestPocketD + 0.006 * S, 0.005 * S, 2, 2.3),
        matLeather
    );
    chestPocketLip.position.set(0.012 * S, chestPocketY + chestPocketH * 0.48, L.frontZ + 0.015 * S);
    animGroup.add(chestPocketLip);

    const chestSlotDivider = makeMesh(
        'chest_pocket_divider_seam',
        makeRoundedBox(0.008 * S, chestPocketH * 0.88, 0.006 * S, 0.002 * S, 2, 2.2),
        matLeather
    );
    chestSlotDivider.position.set(-0.022 * S, chestPocketY - 0.004 * S, L.frontZ + 0.026 * S);
    animGroup.add(chestSlotDivider);

    for (const [rx, ry] of [
        [-chestPocketW * 0.44, chestPocketH * 0.42],
        [chestPocketW * 0.44, chestPocketH * 0.42],
        [-chestPocketW * 0.44, -chestPocketH * 0.42],
        [chestPocketW * 0.44, -chestPocketH * 0.42]
    ]) {
        const riv = makeMesh('chest_pocket_rivet', rivetGeo, matBrass);
        riv.position.set(0.012 * S + rx, chestPocketY + ry, L.frontZ + 0.027 * S);
        animGroup.add(riv);
    }

    mountSurfaceDecal('maker_leather_patch_decal', chestPocketMesh, matMakerPatch, [0.072 * S, 0.054 * S], {
        face: '+z',
        surfaceOffset: 0.0045,
        offsetUV: [0.018 * S, -0.008 * S],
        conformToSurface: 'auto',
        parent: animGroup
    });

    // ---- 5. Secondary Sculpt: Recessed Main Tool Pouch + Articulated Flap (`flap_lid_pivot`) ----
    const pouchZ = L.frontZ + 0.018 * S - 0.5 * (1.55 / S) * L.pouchX * L.pouchX;
    const pouchBody = markNamedPart(makeMesh(
        'main_tool_pouch_body',
        makeRecessedPanel(L.pouchW, L.pouchH, L.pouchD, 0.014 * S, 0.026 * S, 0.005 * S, { upAxis: '+y' }),
        matCanvas
    ));
    pouchBody.position.set(L.pouchX, L.pouchY, pouchZ);
    pouchBody.rotation.y = 0.20;
    animGroup.add(pouchBody);

    const pouchLiner = makeMesh(
        'main_tool_pouch_liner',
        makeRoundedBox(L.pouchW - 0.032 * S, L.pouchH - 0.024 * S, 0.014 * S, 0.003 * S, 2, 2.2),
        matLiner
    );
    pouchLiner.position.set(L.pouchX, L.pouchY + 0.004 * S, pouchZ - 0.006 * S);
    pouchLiner.rotation.y = 0.20;
    animGroup.add(pouchLiner);

    const pouchTrimBase = makeMesh(
        'main_tool_pouch_bottom_guard',
        makeRoundedBox(L.pouchW + 0.008 * S, 0.026 * S, L.pouchD + 0.006 * S, 0.006 * S, 2, 2.3),
        matLeather
    );
    pouchTrimBase.position.set(L.pouchX, L.pouchY - L.pouchH * 0.44, pouchZ);
    pouchTrimBase.rotation.y = 0.20;
    animGroup.add(pouchTrimBase);

    const flapHingeY = L.pouchY + L.pouchH * 0.48;
    const flapPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', animGroup, [L.pouchX, flapHingeY, pouchZ - 0.008 * S], {
        role: 'flap_lid',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-110, 0] },
        defaultOpenRatio: openAmount
    }));
    const flapOffset = makeOffsetGroup(flapPivot, 'flap_lid_offset', { rot: [-openAmount * 1.48, 0.20, 0] });

    const flapTopCrown = makeMesh(
        'pouch_flap_crown',
        makeRoundedBox(L.pouchW + 0.010 * S, 0.016 * S, L.pouchD + 0.012 * S, 0.006 * S, 2, 2.4),
        matLeather
    );
    flapTopCrown.position.set(0, 0.004 * S, L.pouchD * 0.32);
    flapOffset.add(flapTopCrown);

    const flapFrontTongue = makeMesh(
        'pouch_flap_tongue',
        makeRoundedBox(L.pouchW + 0.006 * S, 0.064 * S, 0.014 * S, 0.006 * S, 2, 2.4),
        matLeather
    );
    flapFrontTongue.position.set(0, -0.028 * S, L.pouchD * 0.62);
    flapOffset.add(flapFrontTongue);

    const flapSnapStud = makeMesh('pouch_flap_brass_snap', rivetGeo, matBrass);
    flapSnapStud.scale.set(1.5, 1.5, 1.2);
    flapSnapStud.position.set(0, -0.044 * S, L.pouchD * 0.62 + 0.008 * S);
    flapOffset.add(flapSnapStud);

    // Secondary Left Front Open Utility Pocket (Asymmetric Paired Layout)
    const leftPouchX = 0.102 * S;
    const leftPouchZ = L.frontZ + 0.016 * S - 0.5 * (1.55 / S) * leftPouchX * leftPouchX;
    const leftPouch = markNamedPart(makeMesh(
        'left_hip_pocket',
        makeRoundedBox(0.145 * S, 0.145 * S, 0.032 * S, 0.008 * S, 2, 2.4),
        matCanvas
    ));
    leftPouch.position.set(leftPouchX, L.pouchY + 0.005 * S, leftPouchZ);
    leftPouch.rotation.y = -0.22;
    animGroup.add(leftPouch);

    const leftPouchLip = makeMesh(
        'left_hip_pocket_lip',
        makeRoundedBox(0.152 * S, 0.022 * S, 0.038 * S, 0.006 * S, 2, 2.3),
        matLeather
    );
    leftPouchLip.position.set(leftPouchX, L.pouchY + 0.072 * S, leftPouchZ);
    leftPouchLip.rotation.y = -0.22;
    animGroup.add(leftPouchLip);

    // ---- 6. Structure Knob: Cross-Back X-Harness OR Adjustable Neck-Loop + Rear Tie Bow ----
    if (strapMode === 'cross_back') {
        const backRingY = 0.14 * S;
        const backRingZ = -(L.backZ + 0.012 * S);

        const backCrossPatch = markNamedPart(makeMesh(
            'back_harness_cross_patch',
            makeRoundedBox(0.088 * S, 0.088 * S, 0.016 * S, 0.014 * S, 2, 2.5),
            matLeather
        ));
        backCrossPatch.position.set(0, backRingY, backRingZ);
        backCrossPatch.rotation.z = Math.PI * 0.25;
        animGroup.add(backCrossPatch);

        const backBrassRing = markNamedPart(makeMesh(
            'back_harness_brass_ring',
            new THREE.TorusGeometry(0.034 * S, 0.0065 * S, 10, 20),
            matBrass
        ));
        backBrassRing.position.set(0, backRingY, backRingZ - 0.008 * S);
        animGroup.add(backBrassRing);

        for (const [idx, sgn] of [1, -1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const gx = sgn * L.grommetX;
            const gz = L.frontZ - 0.5 * (1.35 / S) * gx * gx + 0.006 * S;
            const strapPts = [
                [gx, L.grommetY, gz],
                [sgn * L.shoulderX * 0.88, L.bibTopY + 0.065 * S, L.frontZ * 0.58],
                [sgn * L.shoulderX, L.shoulderY, 0.01 * S],
                [sgn * L.shoulderX * 0.84, L.bibTopY + 0.045 * S, -L.backZ * 0.86],
                [0, backRingY, backRingZ - 0.004 * S],
                [-sgn * L.torsoHalfW * 0.62, 0.06 * S, -L.backZ * 0.96],
                [-sgn * L.waistSideX, L.waistY + 0.004 * S, -0.02 * S]
            ];
            const strapMesh = markNamedPart(makeMesh(
                `shoulder_cross_strap_${tag}`,
                makeTaperedTube(strapPts, 0.017 * S, 24, 8, { profile: 'strap', aspect: 0.30 }),
                matLeather
            ));
            animGroup.add(strapMesh);

            const snapHook = makeMesh(`bib_snap_clasp_${tag}`, makeRoundedBox(0.018 * S, 0.034 * S, 0.016 * S, 0.004 * S, 2, 2.3), matBrass);
            snapHook.position.set(gx, L.grommetY + 0.018 * S, gz + 0.004 * S);
            animGroup.add(snapHook);

            const sideDRing = makeMesh(`waist_side_dring_${tag}`, new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 14), matBrass);
            sideDRing.position.set(sgn * (L.waistSideX + 0.006 * S), L.waistY, -0.02 * S);
            sideDRing.rotation.y = Math.PI * 0.5;
            animGroup.add(sideDRing);

            const backTailPts = [
                [sgn * 0.035 * S, L.waistY, -(L.backZ + 0.018 * S)],
                [sgn * 0.055 * S, L.waistY - 0.095 * S, -(L.backZ + 0.034 * S)],
                [sgn * 0.072 * S, L.waistY - 0.185 * S, -(L.backZ + 0.046 * S)]
            ];
            const backTail = makeMesh(
                `waist_strap_tail_${tag}`,
                makeTaperedTube(backTailPts, [0.014 * S, 0.013 * S, 0.011 * S], 10, 6, { profile: 'strap', aspect: 0.30 }),
                matLeather
            );
            animGroup.add(backTail);
        }

        const rearBuckle = markNamedPart(makeMesh('rear_waist_brass_buckle', makeRoundedBox(0.050 * S, 0.044 * S, 0.016 * S, 0.006 * S, 2, 2.4), matBrass));
        rearBuckle.position.set(0, L.waistY, -(L.backZ + 0.018 * S));
        animGroup.add(rearBuckle);
    } else {
        const gz = L.frontZ - 0.5 * (1.35 / S) * L.grommetX * L.grommetX + 0.006 * S;
        const neckPts = [
            [L.grommetX, L.grommetY, gz],
            [L.grommetX * 0.85, L.bibTopY + 0.075 * S, L.frontZ * 0.45],
            [L.grommetX * 0.58, L.shoulderY + 0.035 * S, -0.04 * S],
            [0, L.shoulderY + 0.048 * S, -L.backZ * 0.62],
            [-L.grommetX * 0.58, L.shoulderY + 0.035 * S, -0.04 * S],
            [-L.grommetX * 0.85, L.bibTopY + 0.075 * S, L.frontZ * 0.45],
            [-L.grommetX, L.grommetY, gz]
        ];
        const neckStrap = markNamedPart(makeMesh(
            'adjustable_neck_strap',
            makeTaperedTube(neckPts, 0.015 * S, 24, 8, { profile: 'strap', aspect: 0.32 }),
            matLeather
        ));
        animGroup.add(neckStrap);

        const neckAdjuster = markNamedPart(makeMesh(
            'neck_strap_brass_slider',
            makeRoundedBox(0.034 * S, 0.026 * S, 0.016 * S, 0.005 * S, 2, 2.3),
            matBrass
        ));
        neckAdjuster.position.set(-L.grommetX * 0.84, L.bibTopY + 0.075 * S, L.frontZ * 0.45);
        neckAdjuster.rotation.set(0.35, -0.35, 0.25);
        animGroup.add(neckAdjuster);

        const knotCenter = markNamedPart(makeMesh('rear_tie_knot', makeRoundedBox(0.046 * S, 0.040 * S, 0.032 * S, 0.012 * S, 2, 2.5), matCanvas));
        knotCenter.position.set(0, L.waistY, -(L.backZ + 0.022 * S));
        animGroup.add(knotCenter);

        for (const [idx, sgn] of [1, -1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const bowPts = [
                [0, L.waistY, -(L.backZ + 0.024 * S)],
                [sgn * 0.068 * S, L.waistY + 0.026 * S, -(L.backZ + 0.048 * S)],
                [sgn * 0.088 * S, L.waistY - 0.006 * S, -(L.backZ + 0.042 * S)],
                [0, L.waistY - 0.008 * S, -(L.backZ + 0.024 * S)]
            ];
            const bowLoop = makeMesh(`rear_tie_bow_${tag}`, makeTaperedTube(bowPts, 0.014 * S, 14, 6, { profile: 'strap', aspect: 0.38 }), matCanvas);
            animGroup.add(bowLoop);

            const ribbonPts = [
                [sgn * 0.016 * S, L.waistY - 0.008 * S, -(L.backZ + 0.026 * S)],
                [sgn * 0.048 * S, L.waistY - 0.115 * S, -(L.backZ + 0.042 * S)],
                [sgn * 0.065 * S, L.waistY - 0.215 * S, -(L.backZ + 0.050 * S)]
            ];
            const ribbonTail = makeMesh(`rear_tie_tail_${tag}`, makeTaperedTube(ribbonPts, [0.016 * S, 0.015 * S, 0.013 * S], 10, 6, { profile: 'strap', aspect: 0.32 }), matCanvas);
            animGroup.add(ribbonTail);
        }
    }

    // ---- 7. Tertiary Sculpt & Hero Asymmetry: Workshop Tools + Shop Rag + Inspection Clip-Lamp ----
    if (hasToolCluster) {
        // Left-Hip Hammer Loop + Artisan Brass-Headed Mallet
        const loopX = L.waistSideX + 0.004 * S;
        const loopY = L.waistY - 0.075 * S;
        const loopZ = 0.055 * S;
        const loopPts = [
            [loopX - 0.012 * S, loopY + 0.014 * S, loopZ + 0.026 * S],
            [loopX + 0.036 * S, loopY, loopZ + 0.014 * S],
            [loopX + 0.036 * S, loopY, loopZ - 0.014 * S],
            [loopX - 0.012 * S, loopY + 0.014 * S, loopZ - 0.026 * S]
        ];
        const hammerLoop = markNamedPart(makeMesh('side_hammer_loop', makeTaperedTube(loopPts, 0.011 * S, 12, 6, { profile: 'strap', aspect: 0.35 }), matLeather));
        animGroup.add(hammerLoop);

        const malletGroup = new THREE.Group();
        malletGroup.name = 'artisan_mallet_assembly';
        malletGroup.position.set(loopX + 0.016 * S, loopY + 0.018 * S, loopZ);
        malletGroup.rotation.set(0.14, 0.18, -0.10);

        const malletHandleGeo = makeLatheProfile([
            [0, -0.22 * S],
            [0.014 * S, -0.215 * S],
            [0.016 * S, -0.15 * S],
            [0.011 * S, -0.04 * S],
            [0.013 * S, 0.035 * S],
            [0, 0.042 * S]
        ], 12);
        malletGroup.add(markNamedPart(makeMesh('mallet_wood_handle', malletHandleGeo, matWood)));

        const malletHead = markNamedPart(makeMesh('mallet_brass_head', makeRoundedBox(0.042 * S, 0.040 * S, 0.096 * S, 0.008 * S, 2, 2.4), matBrass));
        malletHead.position.set(0, 0.022 * S, 0);
        malletGroup.add(malletHead);

        const malletCollar = makeMesh('mallet_neck_ferrule', makeRoundedBox(0.028 * S, 0.018 * S, 0.032 * S, 0.004 * S, 2, 2.3), matBrass);
        malletCollar.position.set(0, -0.006 * S, 0);
        malletGroup.add(malletCollar);
        animGroup.add(malletGroup);

        // Right-Hip Brass Towel Ring + Draped Shop Rag
        const ragX = -(L.waistSideX + 0.006 * S);
        const ragY = L.waistY - 0.045 * S;
        const ragZ = 0.062 * S;
        const towelRing = markNamedPart(makeMesh('side_towel_brass_ring', new THREE.TorusGeometry(L.rRing, 0.0045 * S, 8, 16), matBrass));
        towelRing.position.set(ragX, ragY, ragZ);
        towelRing.rotation.y = Math.PI * 0.42;
        animGroup.add(towelRing);

        const ragOuterPts = [
            [ragX - 0.004 * S, ragY - 0.006 * S, ragZ],
            [ragX - 0.024 * S, ragY - 0.088 * S, ragZ + 0.012 * S],
            [ragX - 0.032 * S, ragY - 0.185 * S, ragZ + 0.018 * S]
        ];
        const ragInnerPts = [
            [ragX - 0.002 * S, ragY - 0.008 * S, ragZ - 0.006 * S],
            [ragX - 0.016 * S, ragY - 0.080 * S, ragZ - 0.014 * S],
            [ragX - 0.020 * S, ragY - 0.160 * S, ragZ - 0.016 * S]
        ];
        animGroup.add(markNamedPart(makeMesh('workshop_rag_front', makeTaperedTube(ragOuterPts, [0.022 * S, 0.030 * S, 0.034 * S], 12, 8, { profile: 'strap', aspect: 0.28 }), matRag)));
        animGroup.add(makeMesh('workshop_rag_back', makeTaperedTube(ragInnerPts, [0.020 * S, 0.026 * S, 0.028 * S], 10, 8, { profile: 'strap', aspect: 0.26 }), matRag));

        // Chest Pocket Carpenter Pencil + Brass Caliper Tip
        const pencilMesh = markNamedPart(makeMesh('carpenter_pencil', makeRoundedBox(0.013 * S, 0.115 * S, 0.008 * S, 0.002 * S, 2, 2.2), matWood));
        pencilMesh.position.set(-0.038 * S, chestPocketY + 0.048 * S, L.frontZ + 0.014 * S);
        pencilMesh.rotation.z = 0.08;
        animGroup.add(pencilMesh);

        const caliperBar = makeMesh('pocket_brass_caliper', makeRoundedBox(0.014 * S, 0.095 * S, 0.006 * S, 0.002 * S, 2, 2.2), matBrass);
        caliperBar.position.set(-0.010 * S, chestPocketY + 0.042 * S, L.frontZ + 0.014 * S);
        caliperBar.rotation.z = -0.05;
        animGroup.add(caliperBar);
    }

    // ---- 8. Localized Night-Mode Accent: Brass Chest Clip-On Inspection Lamp (<= 10% Emissive) ----
    const lampX = L.grommetX * 0.72;
    const lampY = L.grommetY - 0.032 * S;
    const lampZ = L.frontZ - 0.5 * (1.35 / S) * lampX * lampX + 0.016 * S;
    const lampGroup = new THREE.Group();
    lampGroup.name = 'clip_inspection_lamp';
    lampGroup.position.set(lampX, lampY, lampZ);
    lampGroup.rotation.y = -0.18;

    const lampHousing = markNamedPart(makeMesh('clip_lamp_housing', makeRoundedBox(0.030 * S, 0.038 * S, 0.026 * S, 0.007 * S, 2, 2.5), matBrass));
    lampGroup.add(lampHousing);

    const lampCore = makeMesh('clip_lamp_led_core', new THREE.SphereGeometry(0.0095 * S, 10, 8), matLampCore, false);
    lampCore.position.set(0, -0.002 * S, 0.010 * S);
    lampGroup.add(lampCore);

    const lampLens = makeMesh('clip_lamp_glass_lens', new THREE.SphereGeometry(0.0125 * S, 12, 8), matLampLens, false);
    lampLens.scale.set(1.0, 1.0, 0.55);
    lampLens.position.set(0, -0.002 * S, 0.012 * S);
    lampGroup.add(lampLens);
    animGroup.add(lampGroup);

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addSocket('tool_loop_l', animGroup, [L.waistSideX + 0.018 * S, L.waistY - 0.075 * S, 0.055 * S], [0, 0, 0], { accepts: ['tool', 'weapon_melee'] });
    addSocket('pouch_slot_r', animGroup, [L.pouchX, L.pouchY + 0.02 * S, pouchZ], [0, 0.20, 0], { accepts: ['pickup', 'prop_small', 'tool'] });

    addCollider({
        name: 'col_apron_bib',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.bibMidY, L.frontZ],
        halfExtents: [L.bibW * 0.52, L.bibH * 0.52, 0.045 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_apron_skirt',
        type: 'box',
        parentNode: skirtPivot,
        center: [0, -L.skirtH * 0.5, 0.01 * S],
        halfExtents: [L.skirtTopW * 0.54, L.skirtH * 0.52, 0.055 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_apron_harness',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0.14 * S, -L.backZ],
        halfExtents: [L.torsoHalfW * 0.85, 0.22 * S, 0.045 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}