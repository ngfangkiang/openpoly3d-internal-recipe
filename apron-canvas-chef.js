// Asset: apron_canvas_chef | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (#5) | Rig: handheld_showcase | Pivot: attach-point
// Primary: curved heavy duck-canvas bib + skinned pleated skirt | Secondary: leather halter strap, pockets, towel ring, rear bow | Tertiary: carved spoon, whisk, probe thermometer, embroidered crest

export const meta = {
    id: 'apron_canvas_chef',
    name: 'Chef Canvas Apron',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_torso', 'articulated_pocket_flap', 'towel_loop'],
    sceneTags: ['apron', 'chef', 'canvas', 'kitchen', 'culinary', 'wearable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'artisan_cream', options: ['artisan_cream', 'bistro_indigo', 'butcher_olive', 'espresso_leather'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        skirtLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasTools: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artisan Bistro Chef', values: { colorway: 'artisan_cream', fitClearance: 1.0, skirtLength: 1.0, openAmount: 0.0, hasTools: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Pastry Apron', values: { colorway: 'artisan_cream', fitClearance: 0.9, skirtLength: 0.75, openAmount: 0.0, hasTools: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Master Butcher Apron', values: { colorway: 'espresso_leather', fitClearance: 1.15, skirtLength: 1.25, openAmount: 0.2, hasTools: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Late-Night Service', values: { colorway: 'bistro_indigo', fitClearance: 1.05, skirtLength: 1.05, openAmount: 0.6, hasTools: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Barista', values: { colorway: 'butcher_olive', fitClearance: 1.0, skirtLength: 0.9, openAmount: 0.0, hasTools: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['chef_toque_hat', 'artisan_kitchen_knife', 'copper_saucepan_pot', 'butcher_block_prep_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeSubdividedSheet, makeTaperedTube, makeLatheProfile, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['artisan_cream', 'bistro_indigo', 'butcher_olive', 'espresso_leather'], 'artisan_cream');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const skirtLength = clamp(options.skirtLength, 0.75, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasTools = options.hasTools !== undefined ? Boolean(options.hasTools) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, skirtLength, openAmount, hasTools, nightMode, scale: S });

    const PALETTES = {
        artisan_cream: { canvas: '#EFE5D1', trim: '#D6C6A9', leather: '#6B4226', towel: '#FFF6E5', stripe: '#C93B4B', brass: '#D4A24C', led: '#FF9E2C' },
        bistro_indigo: { canvas: '#324863', trim: '#23344A', leather: '#7A4A28', towel: '#EEF5FB', stripe: '#2F6FD6', brass: '#D4A24C', led: '#00E5FF' },
        butcher_olive: { canvas: '#4F5D46', trim: '#3B4734', leather: '#5A3A22', towel: '#F4ECDC', stripe: '#3B8C5A', brass: '#C89B4B', led: '#FF9E2C' },
        espresso_leather: { canvas: '#4A362B', trim: '#36251C', leather: '#2C1D15', towel: '#E8DEC8', stripe: '#C93B4B', brass: '#D8AA54', led: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.artisan_cream;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', { fitClearance, buildWidth: roleProfile.hostBuildWidth, pauldronsTier: 1 });

    const torsoHalfWVal = Math.max(0.185, (clr.collarHalfW || 0.20) * 0.96) * fitClearance * S;
    const torsoDepthVal = 0.132 * fitClearance * S;
    const frontZVal = torsoDepthVal + 0.016 * S;
    const backZVal = torsoDepthVal + 0.014 * S;

    const L = strictLayout({
        S,
        fitClearance,
        skirtLength,
        torsoHalfW: torsoHalfWVal,
        torsoDepth: torsoDepthVal,
        frontZ: frontZVal,
        backZ: backZVal,
        bibW: 0.275 * fitClearance * S,
        bibH: 0.34 * S,
        bibThick: 0.014 * S,
        skirtW: 0.44 * fitClearance * S,
        skirtH: 0.46 * skirtLength * S,
        skirtThick: 0.013 * S,
        wrapCurvX: 1.55 / (fitClearance * S),
        waistBandH: 0.044 * S,
        waistBandThick: 0.016 * S,
        neckRiseY: 0.185 * S,
        rGrommet: 0.013 * S,
        rRing: 0.024 * S
    });

    const evalFrontCurveZ = (x) => L.frontZ - 0.5 * L.wrapCurvX * x * x;

    const matCanvas = makeMat('mat_apron_canvas', 'primary_surface', {
        color: pal.canvas, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_apron_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.02, microKind: 'cloth'
    });
    const matLeather = makeMat('mat_leather_strap', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matTowel = makeMat('mat_towel_cloth', 'cloth_accent', {
        color: pal.towel, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matTowelStripe = makeMat('mat_towel_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.86, metalness: 0.0, microKind: 'cloth'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSteel = makeMat('mat_steel_tool', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matWood = makeMat('mat_wood_spoon', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matTimerLed = makeMat('mat_timer_led', 'emissive_core', {
        color: pal.led, roughness: 0.14, metalness: 0.10,
        emissive: pal.led, emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.led, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    const matBibEmblem = makeCanvasDecal('mat_bib_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;

        ctx.fillStyle = '#2B241E';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.setLineDash([w * 0.028, w * 0.02]);
        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.78, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx - w * 0.09, cy - h * 0.09, w * 0.075, 0, Math.PI * 2);
        ctx.arc(cx, cy - h * 0.13, w * 0.088, 0, Math.PI * 2);
        ctx.arc(cx + w * 0.09, cy - h * 0.09, w * 0.075, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(cx - w * 0.11, cy - h * 0.05, w * 0.22, h * 0.09);

        ctx.fillStyle = '#D4A24C';
        ctx.font = `700 ${Math.round(w * 0.105)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER', cx, cy + h * 0.14, w * 0.62);
        ctx.font = `600 ${Math.round(w * 0.075)}px sans-serif`;
        ctx.fillStyle = '#EFE5D1';
        ctx.fillText('CHEF', cx, cy + h * 0.25, w * 0.48);
    }, { size: 512, roughness: 0.78, metalness: 0.06, clipCircle: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.artisan_cream;
        if (matByName.mat_apron_canvas) matByName.mat_apron_canvas.color.set(p.canvas);
        if (matByName.mat_apron_trim) matByName.mat_apron_trim.color.set(p.trim);
        if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
        if (matByName.mat_towel_cloth) matByName.mat_towel_cloth.color.set(p.towel);
        if (matByName.mat_towel_stripe) matByName.mat_towel_stripe.color.set(p.stripe);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_timer_led) {
            matByName.mat_timer_led.color.set(p.led);
            setDayEmissive(matByName.mat_timer_led, p.led, 0.25);
            setNightEmissive(matByName.mat_timer_led, p.led, 1.5);
        }
    });

    // ---- 1. PRIMARY: Upper Bib & Stitched Trim ----
    const bibGeo = makeSubdividedSheet(L.bibW, L.bibH, L.bibThick, {
        segX: 10, segY: 8, topWidthRatio: 0.84, bottomWidthRatio: 1.06,
        curveZ: 0.006 * S, wrapCurvX: L.wrapCurvX, pleatAmp: 0.002 * S, pleatCount: 2, centered: false
    });
    const bibMesh = markNamedPart(makeMesh('apron_bib_panel', bibGeo, matCanvas));
    bibMesh.position.set(0, L.bibH, L.frontZ);
    animGroup.add(bibMesh);

    const topHalfW = L.bibW * 0.42;
    const bibTopPts = [];
    for (let i = 0; i <= 8; i++) {
        const u = -1 + (i / 8) * 2;
        const px = u * topHalfW;
        bibTopPts.push([px, L.bibH - 0.004 * S, evalFrontCurveZ(px) + 0.004 * S]);
    }
    const bibHemTop = makeMesh('apron_bib_hem_top', makeTaperedTube(bibTopPts, 0.0095 * S, 12, 8, { profile: 'strap', aspect: 0.55 }), matTrim);
    animGroup.add(bibHemTop);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const botX = sgn * L.bibW * 0.52;
        const topX = sgn * topHalfW;
        const sidePts = [
            [botX, 0.01 * S, evalFrontCurveZ(botX) + 0.004 * S],
            [(botX + topX) * 0.5, L.bibH * 0.5, evalFrontCurveZ((botX + topX) * 0.5) + 0.005 * S],
            [topX, L.bibH - 0.004 * S, evalFrontCurveZ(topX) + 0.004 * S]
        ];
        animGroup.add(makeMesh(`apron_bib_hem_${tag}`, makeTaperedTube(sidePts, 0.0085 * S, 10, 8, { profile: 'strap', aspect: 0.55 }), matTrim));
    }

    // Embroidered culinary crest decal on upper-right (viewer-left) chest bib
    mountSurfaceDecal('bib_emblem_decal', bibMesh, matBibEmblem, [0.088 * S, 0.088 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0048, offsetUV: [-0.046 * S, 0.036 * S], conformToSurface: 'auto'
    });

    // ---- 2. NECK HALTER STRAP, GROMMETS & COLLAR CLASP PIVOT ----
    const neckAnchorX = topHalfW * 0.84;
    const neckAnchorZ = evalFrontCurveZ(neckAnchorX) + 0.005 * S;
    const neckPts = [
        [-neckAnchorX, L.bibH - 0.016 * S, neckAnchorZ],
        [-neckAnchorX * 0.96, L.bibH + L.neckRiseY * 0.58, neckAnchorZ * 0.32],
        [-neckAnchorX * 0.62, L.bibH + L.neckRiseY * 0.96, -0.055 * S],
        [0, L.bibH + L.neckRiseY, -0.088 * S],
        [neckAnchorX * 0.62, L.bibH + L.neckRiseY * 0.96, -0.055 * S],
        [neckAnchorX * 0.96, L.bibH + L.neckRiseY * 0.58, neckAnchorZ * 0.32],
        [neckAnchorX, L.bibH - 0.016 * S, neckAnchorZ]
    ];
    animGroup.add(markNamedPart(makeMesh('neck_strap_arch', makeTaperedTube(neckPts, 0.013 * S, 24, 8, { profile: 'strap', aspect: 0.38 }), matLeather)));

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const gx = sgn * neckAnchorX;
        const gz = evalFrontCurveZ(gx) + 0.006 * S;
        const gromGeo = makeLatheProfile([
            [0, -0.007 * S], [L.rGrommet, -0.007 * S], [L.rGrommet * 1.08, 0],
            [L.rGrommet, 0.007 * S], [0, 0.007 * S]
        ], 14);
        const gromMesh = makeMesh(`neck_grommet_${tag}`, gromGeo, matBrass);
        gromMesh.rotation.x = Math.PI * 0.5;
        gromMesh.rotation.z = -sgn * 0.14;
        gromMesh.position.set(gx, L.bibH - 0.020 * S, gz);
        animGroup.add(gromMesh);
    }

    const collarClaspPivot = markNamedPart(mountPivotAtLocal('collar_clasp_pivot', animGroup, [neckAnchorX, L.bibH + 0.036 * S, neckAnchorZ - 0.012 * S], {
        role: 'collar_buckle', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-5, 10] }
    }));
    const claspFrame = makeMesh('collar_clasp_buckle', makeRoundedBox(0.034 * S, 0.028 * S, 0.014 * S, 0.005 * S, 2, 2.4), matBrass);
    const claspBar = makeMesh('collar_clasp_pin', makeRoundedBox(0.030 * S, 0.006 * S, 0.016 * S, 0.002 * S, 2, 2.4), matBrass);
    claspBar.position.set(0, 0, 0.002 * S);
    collarClaspPivot.add(claspFrame, claspBar);

    // ---- 3. WAISTBAND & REAR BOW + SKINNED WAIST TIES ----
    const waistPts = [];
    const waistSegs = 28;
    const rxWaist = L.torsoHalfW + 0.014 * S;
    const rzFront = L.frontZ + 0.010 * S;
    const rzBack = L.backZ + 0.008 * S;
    for (let i = 0; i <= waistSegs; i++) {
        const ang = (i / waistSegs) * Math.PI * 2;
        const sx = Math.sin(ang);
        const cz = Math.cos(ang);
        const px = sx * rxWaist;
        const pz = cz >= 0 ? cz * rzFront : cz * rzBack;
        waistPts.push([px, 0, pz]);
    }
    const waistbandMesh = markNamedPart(makeMesh('apron_waistband', makeTaperedTube(waistPts, L.waistBandH * 0.5, 32, 8, {
        profile: 'strap', aspect: 0.36, closed: true, normalHint: [0, 1, 0]
    }), matTrim));
    animGroup.add(waistbandMesh);

    const bowZ = -rzBack - 0.010 * S;
    const bowKnot = markNamedPart(makeMesh('waist_bow_knot', makeRoundedBox(0.044 * S, 0.036 * S, 0.032 * S, 0.012 * S, 2, 2.5), matTrim));
    bowKnot.position.set(0, 0, bowZ);
    animGroup.add(bowKnot);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const loopPts = [
            [0, 0.004 * S, bowZ],
            [sgn * 0.052 * S, 0.022 * S, bowZ - 0.024 * S],
            [sgn * 0.088 * S, -0.002 * S, bowZ - 0.018 * S],
            [sgn * 0.052 * S, -0.022 * S, bowZ - 0.010 * S],
            [0, -0.004 * S, bowZ]
        ];
        animGroup.add(makeMesh(`waist_bow_loop_${tag}`, makeTaperedTube(loopPts, 0.012 * S, 14, 6, { profile: 'strap', aspect: 0.42 }), matTrim));

        const tiePivot = mountPivotAtLocal(`tie_${tag}_pivot`, animGroup, [sgn * 0.016 * S, -0.012 * S, bowZ - 0.006 * S], {
            role: 'cloth_tie', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-10, 45], z: [-18, 18] }
        });
        const tiePts = [
            [0, 0, 0],
            [sgn * 0.026 * S, -0.085 * S, -0.018 * S],
            [sgn * 0.044 * S, -0.185 * S, -0.026 * S],
            [sgn * 0.038 * S, -0.275 * S, -0.020 * S]
        ];
        makeSkinnedTube(`waist_tie_${tag}`, tiePts, [0.015 * S, 0.014 * S, 0.013 * S, 0.012 * S], matTrim, {
            boneCount: 2, bonePrefix: `tie_${tag}`, parent: tiePivot, pinRoot: true,
            tubularSeg: 12, radialSeg: 6, profile: 'strap', aspect: 0.32
        });
    }

    // ---- 4. SKINNED LOWER APRON SKIRT ----
    const skirtPivot = markNamedPart(mountPivotAtLocal('skirt_pivot', animGroup, [0, 0.004 * S, L.frontZ], {
        role: 'apron_skirt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-10, 42], z: [-15, 15] }
    }));
    const skirtGeo = makeSubdividedSheet(L.skirtW, L.skirtH, L.skirtThick, {
        segX: 12, segY: 12, topWidthRatio: 0.94, bottomWidthRatio: 1.12,
        curveZ: 0.022 * S, wrapCurvX: L.wrapCurvX, pleatAmp: 0.007 * S, pleatCount: 5, centered: false
    });
    const skirtRig = bindAutoSkinByAxis('apron_skirt_mesh', skirtGeo, matCanvas, {
        boneCount: 3, bonePrefix: 'skirt', axis: 'y', invert: true, pinRoot: true, parent: skirtPivot
    });
    markNamedPart(skirtRig.mesh);

    const hemHalfW = L.skirtW * 0.54;
    const hemPts = [];
    for (let i = 0; i <= 10; i++) {
        const u = -1 + (i / 10) * 2;
        const px = u * hemHalfW;
        hemPts.push([px, 0.008 * S, 0.022 * S - 0.5 * L.wrapCurvX * px * px + 0.004 * S]);
    }
    const skirtHemMesh = makeMesh('apron_skirt_hem_bar', makeTaperedTube(hemPts, 0.009 * S, 14, 6, { profile: 'strap', aspect: 0.52 }), matTrim);
    skirtRig.tipBone.add(skirtHemMesh);

    const brandTab = makeMesh('hem_brand_tab', makeRoundedBox(0.036 * S, 0.018 * S, 0.008 * S, 0.003 * S, 2, 2.4), matLeather);
    brandTab.position.set(-hemHalfW * 0.68, 0.032 * S, 0.024 * S - 0.5 * L.wrapCurvX * Math.pow(hemHalfW * 0.68, 2) + 0.007 * S);
    brandTab.rotation.y = -0.28;
    skirtRig.tipBone.add(brandTab);

    // ---- 5. SECONDARY: CHEST POCKET & DUAL WAIST POCKETS ----
    const chestPktX = 0.068 * S;
    const chestPktZ = evalFrontCurveZ(chestPktX) + 0.008 * S;
    const chestPktGroup = makeGroup('chest_pocket_group');
    chestPktGroup.position.set(chestPktX, 0.195 * S, chestPktZ);
    chestPktGroup.rotation.y = 0.18;
    chestPktGroup.add(
        makeMesh('chest_pocket_body', makeRoundedBox(0.052 * S, 0.088 * S, 0.016 * S, 0.005 * S, 2, 2.4), matTrim),
        (() => {
            const w = makeMesh('chest_pocket_welt', makeRoundedBox(0.056 * S, 0.014 * S, 0.018 * S, 0.004 * S, 2, 2.4), matLeather);
            w.position.set(0, 0.042 * S, 0.002 * S);
            return w;
        })()
    );
    animGroup.add(chestPktGroup);

    const pktHost = skirtRig.bones[0];
    const pktY = -0.145 * S;
    const pktOffsetX = 0.098 * S;
    const pktCurveDropZ = -0.5 * L.wrapCurvX * pktOffsetX * pktOffsetX;

    // Left (chef's left, +X) deep kangaroo tool pocket with brass rivets
    const leftPktGroup = makeGroup('waist_pocket_l_group');
    leftPktGroup.position.set(pktOffsetX, pktY, pktCurveDropZ + 0.016 * S);
    leftPktGroup.rotation.y = 0.24;
    const leftPktBody = markNamedPart(makeMesh('waist_pocket_l_body', makeRoundedBox(0.145 * S, 0.148 * S, 0.024 * S, 0.008 * S, 2, 2.4), matTrim));
    const leftPktTrim = makeMesh('waist_pocket_l_trim', makeRoundedBox(0.150 * S, 0.018 * S, 0.026 * S, 0.005 * S, 2, 2.4), matLeather);
    leftPktTrim.position.set(0, 0.068 * S, 0.002 * S);
    leftPktGroup.add(leftPktBody, leftPktTrim);
    for (const [rIdx, rSgn] of [-1, 1].entries()) {
        const riv = makeMesh(`waist_pocket_l_rivet_${rIdx + 1}`, new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.008 * S, 8), matBrass);
        riv.rotation.x = Math.PI * 0.5;
        riv.position.set(rSgn * 0.062 * S, 0.068 * S, 0.014 * S);
        leftPktGroup.add(riv);
    }
    pktHost.add(leftPktGroup);

    // Right (chef's right, -X) utility pocket with articulated flap_pivot
    const rightPktGroup = makeGroup('waist_pocket_r_group');
    rightPktGroup.position.set(-pktOffsetX, pktY, pktCurveDropZ + 0.016 * S);
    rightPktGroup.rotation.y = -0.24;
    const rightPktBody = markNamedPart(makeMesh('waist_pocket_r_body', makeRoundedBox(0.138 * S, 0.142 * S, 0.024 * S, 0.008 * S, 2, 2.4), matTrim));
    const rightPktTrim = makeMesh('waist_pocket_r_trim', makeRoundedBox(0.142 * S, 0.016 * S, 0.026 * S, 0.005 * S, 2, 2.4), matLeather);
    rightPktTrim.position.set(0, 0.064 * S, 0.002 * S);
    rightPktGroup.add(rightPktBody, rightPktTrim);

    const pocketFlapPivot = markNamedPart(mountPivotAtLocal('pocket_flap_pivot', rightPktGroup, [0, 0.072 * S, 0.012 * S], {
        role: 'pocket_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const pocketFlapOffset = makeOffsetGroup(pocketFlapPivot, 'pocket_flap_offset', { rot: [-openAmount * 1.15, 0, 0] });
    const flapMesh = makeMesh('waist_pocket_r_flap', makeRoundedBox(0.144 * S, 0.062 * S, 0.012 * S, 0.005 * S, 2, 2.4), matCanvas);
    flapMesh.position.set(0, -0.028 * S, 0.005 * S);
    const flapSnap = makeMesh('waist_pocket_r_snap', new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.008 * S, 10), matBrass);
    flapSnap.rotation.x = Math.PI * 0.5;
    flapSnap.position.set(0, -0.044 * S, 0.011 * S);
    pocketFlapOffset.add(flapMesh, flapSnap);
    pktHost.add(rightPktGroup);

    // ---- 6. SIDE BRASS TOWEL RING & DRAPED STRIPED KITCHEN TOWEL ----
    const towelAnchorX = rxWaist + 0.004 * S;
    const towelTab = makeMesh('towel_loop_tab', makeRoundedBox(0.016 * S, 0.044 * S, 0.026 * S, 0.005 * S, 2, 2.4), matLeather);
    towelTab.position.set(towelAnchorX, -0.016 * S, 0.026 * S);
    animGroup.add(towelTab);

    const towelRingPivot = markNamedPart(mountPivotAtLocal('towel_ring_pivot', animGroup, [towelAnchorX + 0.006 * S, -0.036 * S, 0.026 * S], {
        role: 'towel_loop', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-20, 20] }
    }));
    const towelRingOffset = makeOffsetGroup(towelRingPivot, 'towel_ring_offset', { rot: [openAmount * 0.22, 0, openAmount * 0.14] });
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0055 * S, 8, 18);
    const ringMesh = makeMesh('towel_ring_brass', ringGeo, matBrass);
    ringMesh.rotation.y = Math.PI * 0.5;
    ringMesh.position.set(0, -L.rRing * 0.85, 0);
    towelRingOffset.add(ringMesh);

    const towelBody = markNamedPart(makeMesh('kitchen_towel_body', makeRoundedBox(0.036 * S, 0.215 * S, 0.088 * S, 0.012 * S, 2, 2.5, 1.08), matTowel));
    towelBody.position.set(0.010 * S, -0.125 * S, 0);
    towelBody.rotation.z = 0.07;
    const towelStripe1 = makeMesh('kitchen_towel_stripe_1', makeRoundedBox(0.040 * S, 0.014 * S, 0.090 * S, 0.004 * S, 2, 2.4), matTowelStripe);
    towelStripe1.position.set(0.013 * S, -0.192 * S, 0);
    towelStripe1.rotation.z = 0.07;
    const towelStripe2 = makeMesh('kitchen_towel_stripe_2', makeRoundedBox(0.040 * S, 0.010 * S, 0.090 * S, 0.003 * S, 2, 2.4), matTowelStripe);
    towelStripe2.position.set(0.015 * S, -0.214 * S, 0);
    towelStripe2.rotation.z = 0.07;
    towelRingOffset.add(towelBody, towelStripe1, towelStripe2);

    // ---- 7. TERTIARY (STRUCTURE KNOB): CULINARY TOOLS (SPOON, WHISK, THERMOMETER) ----
    if (hasTools) {
        // Carved warm-wood tasting spoon tucked diagonally into left waist pocket
        const spoonGroup = makeGroup('chef_wooden_spoon');
        spoonGroup.position.set(-0.026 * S, 0.082 * S, 0.004 * S);
        spoonGroup.rotation.set(-0.08, 0.06, 0.19);
        const spoonHandleGeo = makeLatheProfile([
            [0, -0.09 * S], [0.007 * S, -0.085 * S], [0.0085 * S, 0.02 * S],
            [0.0065 * S, 0.08 * S], [0, 0.085 * S]
        ], 10);
        const spoonHandle = makeMesh('spoon_handle', spoonHandleGeo, matWood);
        const spoonBowl = makeMesh('spoon_bowl', makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.42 }), matWood);
        spoonBowl.position.set(0, 0.105 * S, 0.003 * S);
        spoonGroup.add(spoonHandle, spoonBowl);
        leftPktGroup.add(spoonGroup);

        // Brushed stainless balloon whisk tucked beside spoon
        const whiskGroup = makeGroup('chef_steel_whisk');
        whiskGroup.position.set(0.032 * S, 0.076 * S, 0.003 * S);
        whiskGroup.rotation.set(-0.06, -0.05, -0.15);
        const whiskHandleGeo = makeLatheProfile([
            [0, -0.085 * S], [0.011 * S, -0.08 * S], [0.0125 * S, 0.015 * S],
            [0.009 * S, 0.042 * S], [0, 0.045 * S]
        ], 12);
        whiskGroup.add(makeMesh('whisk_handle', whiskHandleGeo, matSteel));
        for (let w = 0; w < 3; w++) {
            const ang = (w / 3) * Math.PI;
            const ca = Math.cos(ang);
            const sa = Math.sin(ang);
            const wPts = [
                [0, 0.038 * S, 0],
                [ca * 0.024 * S, 0.082 * S, sa * 0.024 * S],
                [ca * 0.018 * S, 0.128 * S, sa * 0.018 * S],
                [0, 0.144 * S, 0],
                [-ca * 0.018 * S, 0.128 * S, -sa * 0.018 * S],
                [-ca * 0.024 * S, 0.082 * S, -sa * 0.024 * S],
                [0, 0.038 * S, 0]
            ];
            whiskGroup.add(makeMesh(`whisk_wire_${w + 1}`, makeTaperedTube(wPts, 0.0024 * S, 14, 5), matSteel));
        }
        leftPktGroup.add(whiskGroup);

        // Instant-read chef's probe thermometer clipped in chest pocket with localized amber LED
        const thermoGroup = makeGroup('chef_probe_thermometer');
        thermoGroup.position.set(0.004 * S, 0.044 * S, 0.004 * S);
        thermoGroup.rotation.z = -0.06;
        const thermoStem = makeMesh('thermo_stem', new THREE.CylinderGeometry(0.0032 * S, 0.0026 * S, 0.092 * S, 8), matSteel);
        thermoStem.position.set(0, -0.026 * S, 0);
        const thermoHeadGeo = makeLatheProfile([
            [0, -0.006 * S], [0.015 * S, -0.006 * S], [0.016 * S, 0.004 * S],
            [0.013 * S, 0.008 * S], [0, 0.008 * S]
        ], 14);
        const thermoHead = makeMesh('thermo_head', thermoHeadGeo, matSteel);
        thermoHead.rotation.x = Math.PI * 0.5;
        thermoHead.position.set(0, 0.028 * S, 0.005 * S);
        const thermoLed = makeMesh('thermo_led', new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.004 * S, 10), matTimerLed, false);
        thermoLed.rotation.x = Math.PI * 0.5;
        thermoLed.position.set(0, 0.028 * S, 0.012 * S);
        thermoGroup.add(thermoStem, thermoHead, thermoLed);
        chestPktGroup.add(thermoGroup);
    }

    // ---- 8. SOCKETS & ANALYTICAL COLLIDERS ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addCollider({
        name: 'col_apron_bib', type: 'box', parentNode: animGroup,
        center: [0, L.bibH * 0.5, L.frontZ * 0.45],
        halfExtents: [L.torsoHalfW + 0.025 * S, L.bibH * 0.55, L.torsoDepth + 0.035 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_apron_skirt', type: 'box', parentNode: skirtPivot,
        center: [0, -L.skirtH * 0.5, -0.04 * S],
        halfExtents: [L.skirtW * 0.48, L.skirtH * 0.52, 0.08 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}