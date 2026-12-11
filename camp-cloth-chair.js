// Asset: camp_cloth_chair | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Folding wood-and-canvas camp chair with reclining backrest (lid_pivot), recline latch (lever_pivot),
// rear storage pocket + woven camp patch, optional cupholder side tray & clip-on brass camp lantern.

export const meta = {
    id: 'camp_cloth_chair',
    name: 'Camp Cloth Chair',
    pack: 'camping_outdoor',
    archetype: 'interactive_prop',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_camp', 'reclining_backrest', 'surface_placement'],
    sceneTags: ['camp', 'chair', 'camping', 'outdoor', 'canvas', 'wood', 'folding', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_canvas', options: ['olive_canvas', 'terracotta_camp', 'navy_expedition'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.56, min: 0.48, max: 0.68, step: 0.04 },
        hasSideTray: { type: 'boolean', group: 'structure', default: true },
        hasLantern: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Olive Camp Chair', values: { colorway: 'olive_canvas', accentColor: '', seatWidth: 0.56, hasSideTray: true, hasLantern: true, openAmount: 0.2, nightMode: false } },
        compact_min: { label: 'Ultralight Trail Chair', values: { colorway: 'terracotta_camp', accentColor: '', seatWidth: 0.48, hasSideTray: false, hasLantern: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Wide Basecamp Lounger', values: { colorway: 'navy_expedition', accentColor: '', seatWidth: 0.68, hasSideTray: true, hasLantern: true, openAmount: 0.6, nightMode: false } },
        night_or_state: { label: 'Campfire Night Lounger', values: { colorway: 'olive_canvas', accentColor: '#FF9E2C', seatWidth: 0.56, hasSideTray: false, hasLantern: true, openAmount: 0.8, nightMode: true } },
        alt_silhouette: { label: 'Expedition Day Chair', values: { colorway: 'navy_expedition', accentColor: '#FF9E2C', seatWidth: 0.60, hasSideTray: true, hasLantern: false, openAmount: 0.4, nightMode: false } }
    },
    relatedAssets: ['camp_firepit_kettle', 'canvas_ridge_tent', 'folding_camp_table', 'insulated_camp_cooler'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_canvas', 'terracotta_camp', 'navy_expedition'], 'olive_canvas');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.48, 0.68, 0.56);
    const hasSideTray = options.hasSideTray !== undefined ? Boolean(options.hasSideTray) : true;
    const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasSideTray, hasLantern, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_canvas: {
            cloth: '#4F6D48', trimCloth: '#D6C4A1', wood: '#9C6B3F',
            leather: '#5E3A22', frame: '#343B44', brass: '#D4A24C',
            enamel: '#C93B4B', glow: '#FF9E2C'
        },
        terracotta_camp: {
            cloth: '#B85A3A', trimCloth: '#E6D6BC', wood: '#875730',
            leather: '#4E2F1B', frame: '#2E343D', brass: '#D4A24C',
            enamel: '#2F6FD6', glow: '#FFAA3B'
        },
        navy_expedition: {
            cloth: '#2E4C73', trimCloth: '#D9CBB2', wood: '#A8794C',
            leather: '#643E24', frame: '#363E4A', brass: '#CFA049',
            enamel: '#E3A43B', glow: '#FFB142'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_canvas;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        seatW: seatWidth,
        seatD: 0.48,
        seatY: 0.43,
        backH: 0.50,
        armY: 0.62,
        halfW: seatWidth * 0.5,
        frameX: seatWidth * 0.5 + 0.028,
        frontZ: 0.22,
        rearZ: -0.22,
        footZ: 0.25,
        rTube: 0.016,
        rPost: 0.014,
        rBar: 0.013,
        rFoot: 0.022,
        smooth: roleProfile.smoothness || 2.35
    });

    const matCloth = makeMat('mat_chair_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matTrimCloth = makeMat('mat_chair_trim_cloth', 'secondary_trim', {
        color: pal.trimCloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matLeather = makeMat('mat_chair_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.03, microKind: 'leather'
    });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', {
        color: '#262A30', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matFrame = makeMat('mat_chair_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matEnamel = makeMat('mat_camp_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.18, metalness: 0.14
    });
    const matCoffee = makeMat('mat_camp_coffee', 'primary_surface', {
        color: '#3A2315', roughness: 0.14, metalness: 0.04
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#D8F1FF', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.34, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });

    const patchDecalMat = makeCanvasDecal('mat_camp_patch_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#EFE3C8';
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 22);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#3B6E4C';
        ctx.beginPath();
        ctx.moveTo(w * 0.20, h * 0.68);
        ctx.lineTo(w * 0.44, h * 0.28);
        ctx.lineTo(w * 0.68, h * 0.68);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#568C64';
        ctx.beginPath();
        ctx.moveTo(w * 0.44, h * 0.68);
        ctx.lineTo(w * 0.66, h * 0.36);
        ctx.lineTo(w * 0.84, h * 0.68);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#D48A3B';
        ctx.beginPath();
        ctx.arc(w * 0.72, h * 0.28, 18, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#5A3A22';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BASECAMP', w * 0.5, h * 0.80, w - 52);
    }, { size: 256, roughness: 0.84, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_canvas;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_cloth) matByName.mat_chair_cloth.color.set(p.cloth);
        if (matByName.mat_chair_trim_cloth) matByName.mat_chair_trim_cloth.color.set(p.trimCloth);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_leather) matByName.mat_chair_leather.color.set(p.leather);
        if (matByName.mat_chair_frame) matByName.mat_chair_frame.color.set(p.frame);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
        if (matByName.mat_camp_enamel) matByName.mat_camp_enamel.color.set(p.enamel);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.75);
        }
    });

    // ---- 1. Primary Structural X-Frame, Foot Caps & Cross-Stretchers ----
    const footCapGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 0.94, 0.026], [L.rTube * 1.06, 0.036], [0, 0.036]
    ], 10);
    const hubGeo = makeLatheProfile([
        [0, -0.024], [0.024, -0.024], [0.026, -0.016], [0.026, 0.016], [0.024, 0.024], [0, 0.024]
    ], 12);
    const rivetGeo = new THREE.SphereGeometry(0.0085, 8, 6);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const xOuter = sx * (L.frameX + 0.010);
        const xInner = sx * (L.frameX - 0.010);

        for (const sz of [-1, 1]) {
            const fTag = `${tag}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sz > 0 ? xOuter : xInner;
            const footCap = markNamedPart(makeMesh(`chair_foot_${fTag}`, footCapGeo, matRubber));
            footCap.position.set(fx, 0, sz * L.footZ);
            animGroup.add(footCap);
        }

        makeStrutBetween(
            `chair_xleg_front_${tag}`,
            [xOuter, 0.016, L.footZ],
            [xOuter, L.seatY - 0.008, L.rearZ],
            L.rTube, matWood, { parent: animGroup, embed: 0.014, radialSeg: 10 }
        );
        makeStrutBetween(
            `chair_xleg_rear_${tag}`,
            [xInner, 0.016, -L.footZ],
            [xInner, L.seatY - 0.008, L.frontZ],
            L.rTube, matWood, { parent: animGroup, embed: 0.014, radialSeg: 10 }
        );

        const hub = markNamedPart(makeMesh(`chair_xhub_${tag}`, hubGeo, matBrass));
        hub.rotation.z = Math.PI * 0.5;
        hub.position.set(sx * L.frameX, L.seatY * 0.5, 0);
        animGroup.add(hub);

        makeStrutBetween(
            `chair_seat_rail_${tag}`,
            [sx * L.frameX, L.seatY, L.rearZ - 0.025],
            [sx * L.frameX, L.seatY, L.frontZ + 0.032],
            L.rTube * 1.04, matWood, { parent: animGroup, embed: 0.012, radialSeg: 10 }
        );

        makeStrutBetween(
            `chair_arm_post_front_${tag}`,
            [sx * L.frameX, L.seatY - 0.012, L.frontZ - 0.025],
            [sx * L.frameX, L.armY - 0.012, L.frontZ - 0.008],
            L.rPost, matWood, { parent: animGroup, embed: 0.014, radialSeg: 10 }
        );
        makeStrutBetween(
            `chair_arm_post_rear_${tag}`,
            [sx * L.frameX, L.seatY - 0.012, L.rearZ + 0.045],
            [sx * L.frameX, L.armY - 0.012, L.rearZ + 0.025],
            L.rPost, matWood, { parent: animGroup, embed: 0.014, radialSeg: 10 }
        );

        const armrest = markNamedPart(makeMesh(
            `chair_armrest_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.028, L.seatD + 0.05, 0.012, 2, L.smooth)),
            matWood
        ));
        armrest.position.set(sx * L.frameX, L.armY, 0.012);
        animGroup.add(armrest);

        for (const rz of [L.frontZ - 0.008, L.rearZ + 0.025]) {
            const stud = makeMesh(`chair_arm_rivet_${tag}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            stud.position.set(sx * L.frameX, L.armY + 0.014, rz);
            animGroup.add(stud);
        }
    }

    makeStrutBetween('chair_front_bar', [-L.frameX, L.seatY - 0.006, L.frontZ], [L.frameX, L.seatY - 0.006, L.frontZ], L.rBar * 1.15, matWood, { parent: animGroup, embed: 0.018, radialSeg: 10 });
    makeStrutBetween('chair_rear_bar', [-L.frameX, L.seatY - 0.006, L.rearZ], [L.frameX, L.seatY - 0.006, L.rearZ], L.rBar * 1.15, matWood, { parent: animGroup, embed: 0.018, radialSeg: 10 });
    makeStrutBetween('chair_center_axle', [-L.frameX, L.seatY * 0.5, 0], [L.frameX, L.seatY * 0.5, 0], 0.011, matFrame, { parent: animGroup, embed: 0.018, radialSeg: 8 });
    makeStrutBetween('chair_lower_stretcher', [-L.frameX + 0.008, 0.125, -L.footZ * 0.52], [L.frameX - 0.008, 0.125, -L.footZ * 0.52], 0.010, matFrame, { parent: animGroup, embed: 0.018, radialSeg: 8 });

    // ---- 2. Tensioned Canvas Seat Sling & Trim Straps ----
    const seatSling = markNamedPart(makeMesh(
        'chair_seat_canvas',
        makeRoundedBox(L.seatW - 0.008, 0.036, L.seatD - 0.032, 0.015, 3, 2.2),
        matCloth
    ));
    seatSling.position.set(0, L.seatY + 0.005, 0.004);
    animGroup.add(seatSling);

    const frontBolsterGeo = makeTaperedTube(
        [[-L.halfW + 0.01, 0, 0], [0, 0.004, 0.005], [L.halfW - 0.01, 0, 0]],
        0.022, 10, 10, { capEnds: true }
    );
    const frontBolster = makeMesh('chair_seat_front_roll', frontBolsterGeo, matCloth);
    frontBolster.position.set(0, L.seatY + 0.004, L.frontZ - 0.006);
    animGroup.add(frontBolster);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const stripe = makeMesh(
            `chair_seat_stripe_${tag}`,
            makeRoundedBox(0.038, 0.008, L.seatD - 0.044, 0.003, 1, 2.4),
            matTrimCloth
        );
        stripe.position.set(sx * (L.halfW - 0.055), L.seatY + 0.024, 0.004);
        animGroup.add(stripe);

        const sleeve = makeMesh(
            `chair_seat_sleeve_${tag}`,
            makeRoundedBox(0.042, 0.038, L.seatD - 0.06, 0.012, 2, 2.3),
            matTrimCloth
        );
        sleeve.position.set(sx * L.frameX, L.seatY + 0.002, 0.004);
        animGroup.add(sleeve);
    }

    // ---- 3. Recline Latch Lever (lever_pivot) ----
    const leverPivot = markNamedPart(mountPivotAtLocal(
        'lever_pivot', animGroup,
        [-L.frameX + 0.036, L.armY - 0.022, L.rearZ + 0.055],
        { role: 'recline_latch', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-35, 35] }, defaultOpenRatio: openAmount }
    ));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [openAmount * 0.42, 0, 0] });
    const leverArm = makeMesh('chair_latch_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.016, 0.018, 0.085, 0.005, 1, 2.5)), matBrass);
    leverArm.position.set(0, 0, 0.036);
    const leverKnob = makeMesh('chair_latch_knob', makeRoundedBox(0.026, 0.024, 0.032, 0.009, 2, 2.2), matLeather);
    leverKnob.position.set(0, 0, 0.082);
    leverOff.add(leverArm, leverKnob);

    // ---- 4. Articulated Reclining Backrest (lid_pivot -> lid_offset) ----
    const lidPivot = markNamedPart(mountPivotAtLocal(
        'lid_pivot', animGroup,
        [0, L.seatY, L.rearZ],
        { role: 'backrest_recline', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-32, 0] }, defaultOpenRatio: openAmount }
    ));
    const reclineRad = (10 + openAmount * 22) * (Math.PI / 180);
    const lidOff = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [-reclineRad, 0, 0] });

    const finialGeo = makeLatheProfile([
        [0, 0], [L.rTube * 1.15, 0], [L.rTube * 1.25, 0.016], [L.rTube * 0.85, 0.034], [0, 0.040]
    ], 10);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const knuckle = makeMesh(`chair_back_hinge_${tag}`, hubGeo, matBrass);
        knuckle.rotation.z = Math.PI * 0.5;
        knuckle.position.set(sx * L.frameX, 0, 0);
        lidOff.add(knuckle);

        makeStrutBetween(
            `chair_back_pole_${tag}`,
            [sx * L.frameX, -0.012, 0],
            [sx * L.frameX, L.backH, 0],
            L.rTube, matWood, { parent: lidOff, embed: 0.012, radialSeg: 10 }
        );

        const finial = makeMesh(`chair_back_finial_${tag}`, finialGeo, matBrass);
        finial.position.set(sx * L.frameX, L.backH - 0.004, 0);
        lidOff.add(finial);

        const backSleeve = makeMesh(
            `chair_back_sleeve_${tag}`,
            makeRoundedBox(0.044, L.backH - 0.14, 0.044, 0.014, 2, 2.3),
            matTrimCloth
        );
        backSleeve.position.set(sx * L.frameX, L.backH * 0.53, 0.002);
        lidOff.add(backSleeve);
    }

    makeStrutBetween('chair_back_top_bar', [-L.frameX, L.backH - 0.026, 0], [L.frameX, L.backH - 0.026, 0], L.rBar, matWood, { parent: lidOff, embed: 0.016, radialSeg: 10 });
    makeStrutBetween('chair_back_low_bar', [-L.frameX, 0.085, 0], [L.frameX, 0.085, 0], 0.011, matFrame, { parent: lidOff, embed: 0.016, radialSeg: 8 });

    const backCanvas = markNamedPart(makeMesh(
        'chair_back_canvas',
        makeCurvedPatch(L.seatW - 0.008, L.backH - 0.13, 0.028, 0.14, 0.03, { segX: 10, segY: 8 }),
        matCloth
    ));
    backCanvas.position.set(0, L.backH * 0.53, 0.010);
    lidOff.add(backCanvas);

    // Quilted Headrest Pillow + Leather Straps
    const pillow = markNamedPart(makeMesh(
        'chair_headrest_pillow',
        makeRoundedBox(L.seatW * 0.62, 0.115, 0.068, 0.032, 3, 2.18),
        matTrimCloth
    ));
    pillow.position.set(0, L.backH - 0.085, 0.044);
    lidOff.add(pillow);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sxPos = sx * (L.seatW * 0.18);
        const strapGeo = makeTaperedTube(
            [[sxPos, L.backH - 0.125, 0.042], [sxPos, L.backH - 0.018, 0.042], [sxPos, L.backH - 0.014, -0.016], [sxPos, L.backH - 0.125, -0.018]],
            0.012, 12, 6, { profile: 'strap', aspect: 0.35, capEnds: true }
        );
        const strap = makeMesh(`chair_pillow_strap_${tag}`, strapGeo, matLeather);
        const buckle = makeMesh(`chair_pillow_buckle_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.024, 0.012, 0.004, 1, 2.5)), matBrass);
        buckle.position.set(sxPos, L.backH - 0.085, -0.022);
        lidOff.add(strap, buckle);
    }

    // Back-3/4 Polish: Rear Canvas Storage Pocket + Leather Flap + Woven Camp Patch
    const rearPocket = markNamedPart(makeMesh(
        'chair_rear_pocket',
        makeRoundedBox(L.seatW * 0.56, 0.165, 0.026, 0.009, 2, 2.35),
        matTrimCloth
    ));
    rearPocket.position.set(0, L.backH * 0.44, -0.018);
    const pocketFlap = makeMesh(
        'chair_rear_pocket_flap',
        makeRoundedBox(L.seatW * 0.58, 0.052, 0.016, 0.006, 2, 2.4),
        matLeather
    );
    pocketFlap.position.set(0, L.backH * 0.44 + 0.068, -0.028);
    const pocketSnap = makeMesh('chair_rear_pocket_snap', rivetGeo, matBrass);
    pocketSnap.position.set(0, L.backH * 0.44 + 0.056, -0.038);
    lidOff.add(rearPocket, pocketFlap, pocketSnap);

    mountSurfaceDecal('chair_camp_patch', rearPocket, patchDecalMat, [0.11, 0.095], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, -0.022], parent: lidOff
    });

    // ---- 5. Optional Structure: Fold-Out Side Tray + Enamel Camp Mug ----
    let cupSlotPos = [-L.frameX, L.armY + 0.016, L.frontZ - 0.02];
    if (hasSideTray) {
        const trayX = -(L.frameX + 0.125);
        const trayY = L.armY - 0.014;
        const trayZ = 0.025;

        makeStrutBetween('chair_tray_bracket_f', [-L.frameX - 0.01, trayY - 0.008, trayZ + 0.07], [trayX + 0.06, trayY - 0.008, trayZ + 0.07], 0.009, matBrass, { parent: animGroup, embed: 0.015, radialSeg: 8 });
        makeStrutBetween('chair_tray_bracket_b', [-L.frameX - 0.01, trayY - 0.008, trayZ - 0.07], [trayX + 0.06, trayY - 0.008, trayZ - 0.07], 0.009, matBrass, { parent: animGroup, embed: 0.015, radialSeg: 8 });
        makeStrutBetween('chair_tray_brace', [-L.frameX - 0.008, L.seatY + 0.02, trayZ], [trayX + 0.02, trayY - 0.012, trayZ], 0.009, matFrame, { parent: animGroup, embed: 0.014, radialSeg: 8 });

        const sideTray = markNamedPart(makeMesh(
            'chair_side_tray',
            bakeConvexEdgeHighlight(makeRoundedBox(0.19, 0.022, 0.25, 0.009, 2, L.smooth)),
            matWood
        ));
        sideTray.position.set(trayX, trayY, trayZ);
        animGroup.add(sideTray);

        const cupRingGeo = makeLatheProfile([
            [0.044, 0], [0.052, 0], [0.052, 0.018], [0.044, 0.018], [0.044, 0]
        ], 14);
        const cupRing = makeMesh('chair_cupholder_ring', cupRingGeo, matFrame);
        cupRing.position.set(trayX, trayY + 0.011, trayZ + 0.052);
        animGroup.add(cupRing);
        cupRingGeo.dispose();

        const mugY = trayY + 0.011;
        const mugZ = trayZ + 0.052;
        const mugTilt = (rand() - 0.5) * 0.06;
        const mugGeo = makeLatheProfile([
            [0, 0], [0.036, 0], [0.039, 0.012], [0.039, 0.088], [0.042, 0.094],
            [0.034, 0.094], [0.033, 0.012], [0, 0.012]
        ], 14);
        const campMug = markNamedPart(makeMesh('chair_camp_mug', mugGeo, matEnamel));
        campMug.position.set(trayX, mugY, mugZ);
        campMug.rotation.y = 0.55 + mugTilt;
        const mugHandleGeo = makeTaperedTube(
            [[0.036, 0.074, 0], [0.064, 0.072, 0], [0.066, 0.030, 0], [0.036, 0.024, 0]],
            0.0065, 10, 6, { capEnds: true }
        );
        const mugHandle = makeMesh('chair_camp_mug_handle', mugHandleGeo, matBrass);
        campMug.add(mugHandle);
        const coffeeDisc = makeMesh('chair_camp_mug_coffee', new THREE.CylinderGeometry(0.033, 0.033, 0.006, 12), matCoffee);
        coffeeDisc.position.set(0, 0.076, 0);
        campMug.add(coffeeDisc);
        animGroup.add(campMug);
        mugGeo.dispose();

        const mapBook = makeMesh('chair_trail_map', makeRoundedBox(0.11, 0.014, 0.085, 0.004, 1, 2.4), matTrimCloth);
        mapBook.position.set(trayX, trayY + 0.018, trayZ - 0.058);
        mapBook.rotation.y = -0.18 + (rand() - 0.5) * 0.08;
        animGroup.add(mapBook);

        cupSlotPos = [trayX, trayY + 0.012, mugZ];
    }

    // ---- 6. Optional Structure: Clip-On Brass Camp Lantern (Night Focal Glow) ----
    if (hasLantern) {
        const lx = L.frameX + 0.115;
        const hookGeo = makeTaperedTube(
            [[L.frameX - 0.006, L.backH - 0.035, 0], [L.frameX + 0.055, L.backH + 0.048, 0.01], [lx, L.backH + 0.042, 0.015], [lx, L.backH + 0.008, 0.015]],
            0.0075, 12, 8, { capEnds: true }
        );
        const lanternHook = makeMesh('chair_lantern_hook', hookGeo, matBrass);
        lidOff.add(lanternHook);

        const lanTopY = L.backH + 0.008;
        const lanBaseY = lanTopY - 0.145;
        const lanCapGeo = makeLatheProfile([
            [0, 0], [0.052, 0], [0.048, 0.016], [0.026, 0.032], [0.012, 0.040], [0, 0.040]
        ], 12);
        const lanCap = markNamedPart(makeMesh('chair_lantern_cap', lanCapGeo, matBrass));
        lanCap.position.set(lx, lanTopY - 0.038, 0.015);
        lidOff.add(lanCap);

        const lanBaseGeo = makeLatheProfile([
            [0, 0], [0.046, 0], [0.050, 0.018], [0.044, 0.034], [0, 0.034]
        ], 12);
        const lanBase = makeMesh('chair_lantern_base', lanBaseGeo, matFrame);
        lanBase.position.set(lx, lanBaseY, 0.015);
        lidOff.add(lanBase);

        const lanGlassGeo = makeLatheProfile([
            [0.034, 0], [0.042, 0.038], [0.034, 0.078]
        ], 12);
        const lanGlass = makeMesh('chair_lantern_glass', lanGlassGeo, matGlass, false);
        lanGlass.position.set(lx, lanBaseY + 0.032, 0.015);
        lidOff.add(lanGlass);

        const lanCore = makeMesh('chair_lantern_core', new THREE.SphereGeometry(0.020, 10, 8), matGlow, false);
        lanCore.position.set(lx, lanBaseY + 0.072, 0.015);
        lidOff.add(lanCore);

        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + 0.35;
            const rx = lx + Math.cos(ang) * 0.044;
            const rz = 0.015 + Math.sin(ang) * 0.044;
            makeStrutBetween(
                `chair_lantern_cage_${i + 1}`,
                [rx, lanBaseY + 0.028, rz],
                [rx, lanTopY - 0.034, rz],
                0.004, matBrass, { parent: lidOff, embed: 0.008, radialSeg: 6 }
            );
        }
        lanCapGeo.dispose();
        lanBaseGeo.dispose();
        lanGlassGeo.dispose();
    }

    footCapGeo.dispose();
    hubGeo.dispose();
    finialGeo.dispose();
    rivetGeo.dispose();

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('seat_point', animGroup, [0, L.seatY + 0.022, 0.01], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('top_stack', lidOff, [0, L.backH, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('cup_slot', animGroup, cupSlotPos, [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(animGroup, { name: 'col_camp_chair_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}