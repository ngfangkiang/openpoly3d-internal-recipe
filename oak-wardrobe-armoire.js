// Asset: oak_wardrobe_armoire | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Heirloom oak wardrobe armoire with recessed hanging bay, outward-swinging twin doors, sliding linen drawer & optional carved pediment crown.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot, drawer_bottom_pivot prismatic_slide) | 4-view vinyl_chibi artisan wood & brass finish.

export const meta = {
    id: 'oak_wardrobe_armoire',
    name: 'Oak Wardrobe Armoire',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_door', 'openable_drawer', 'surface_placement'],
    sceneTags: ['wardrobe', 'armoire', 'oak', 'cabinet', 'furniture', 'interior', 'bedroom', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'honey_oak', options: ['honey_oak', 'dark_walnut', 'ivory_heirloom'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.24, min: 1.00, max: 1.48, step: 0.12 },
        hasCrownCrest: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Honey Oak Heirloom', values: { colorway: 'honey_oak', accentColor: '', widthSpan: 1.24, hasCrownCrest: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Ivory Closet', values: { colorway: 'ivory_heirloom', accentColor: '', widthSpan: 1.00, hasCrownCrest: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Walnut', values: { colorway: 'dark_walnut', accentColor: '', widthSpan: 1.48, hasCrownCrest: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Warm Evening Closet', values: { colorway: 'honey_oak', accentColor: '#FF9E2C', widthSpan: 1.24, hasCrownCrest: true, openAmount: 0.6, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Modern Flat-Top Oak', values: { colorway: 'ivory_heirloom', accentColor: '#FFD166', widthSpan: 1.36, hasCrownCrest: false, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['oak_bedside_nightstand', 'oak_chest_of_drawers', 'oak_vanity_dressing_table', 'upholstered_bedroom_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['honey_oak', 'dark_walnut', 'ivory_heirloom'], 'honey_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.00, 1.48, 1.24);
    const hasCrownCrest = options.hasCrownCrest !== undefined ? Boolean(options.hasCrownCrest) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasCrownCrest, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.25, 2.55, 2.40);

    const PALETTES = {
        honey_oak: { wood: '#9C6B3F', trim: '#6E4726', brass: '#D4A24C', linen: '#E8DCC8', linenAlt: '#4C6B5E', mirror: '#B8D4E3', glow: '#FF9E2C' },
        dark_walnut: { wood: '#5A3A22', trim: '#3D2514', brass: '#C89B42', linen: '#D6C8B4', linenAlt: '#8B3A3A', mirror: '#A8C4D4', glow: '#FFB347' },
        ivory_heirloom: { wood: '#E5DAC8', trim: '#BFA98A', brass: '#D4A24C', linen: '#C9D6DF', linenAlt: '#6B8CA6', mirror: '#C2DDEB', glow: '#FFE28A' }
    };
    const pal = PALETTES[colorway] || PALETTES.honey_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cabW = widthSpan * S;
    const cabH = 1.96 * S;
    const cabD = 0.62 * S;
    const legH = 0.12 * S;
    const plinthH = 0.068 * S;
    const drawerZoneH = 0.28 * S;
    const waistH = 0.036 * S;
    const corniceH = 0.092 * S;
    const upperBodyH = cabH - legH - plinthH - drawerZoneH - waistH - corniceH;
    const wallT = 0.044 * S;

    const L = strictLayout({
        S, cabW, cabH, cabD, legH, plinthH, drawerZoneH, waistH, corniceH, upperBodyH, wallT,
        plinthY: legH + plinthH * 0.5,
        drawerY: legH + plinthH + drawerZoneH * 0.5,
        waistY: legH + plinthH + drawerZoneH + waistH * 0.5,
        upperY: legH + plinthH + drawerZoneH + waistH + upperBodyH * 0.5,
        corniceBaseY: legH + plinthH + drawerZoneH + waistH + upperBodyH,
        innerW: cabW - wallT * 2,
        innerD: cabD - wallT,
        doorW: (cabW - wallT * 2 - 0.010 * S) * 0.5,
        doorH: upperBodyH - wallT * 1.65,
        doorThick: 0.036 * S,
        drawerStroke: 0.36 * S,
        hasCrownCrest
    });

    const matWood = makeMat('mat_wardrobe_oak', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_wardrobe_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_wardrobe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLinen = makeMat('mat_wardrobe_linen', 'cloth_accent', {
        color: pal.linen, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matLinenAlt = makeMat('mat_wardrobe_linen_alt', 'cloth_accent', {
        color: pal.linenAlt, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matMirror = makeMat('mat_wardrobe_mirror', 'glass_clear', {
        color: pal.mirror, roughness: 0.08, metalness: 0.42, hdrMetalness: 0.88, transparent: false
    });
    const matGlow = makeMat('mat_wardrobe_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matMedallion = makeCanvasDecal('decal_oak_medallion', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#4A2E16';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E0B45A';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E8C470';
        ctx.beginPath();
        ctx.ellipse(cx, cy - r * 0.06, r * 0.22, r * 0.44, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.44);
        ctx.lineTo(cx, cy + r * 0.42);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.48 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.honey_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wardrobe_oak) matByName.mat_wardrobe_oak.color.set(p.wood);
        if (matByName.mat_wardrobe_trim) matByName.mat_wardrobe_trim.color.set(p.trim);
        if (matByName.mat_wardrobe_brass) matByName.mat_wardrobe_brass.color.set(p.brass);
        if (matByName.mat_wardrobe_linen) matByName.mat_wardrobe_linen.color.set(p.linen);
        if (matByName.mat_wardrobe_linen_alt) matByName.mat_wardrobe_linen_alt.color.set(p.linenAlt);
        if (matByName.mat_wardrobe_mirror) matByName.mat_wardrobe_mirror.color.set(p.mirror);
        if (matByName.mat_wardrobe_led) {
            matByName.mat_wardrobe_led.color.set(g);
            setDayEmissive(matByName.mat_wardrobe_led, g, 0.20);
            setNightEmissive(matByName.mat_wardrobe_led, g, 1.55);
        }
    });

    const footGeo = makeLatheProfile([
        [0, 0],
        [0.030 * S, 0],
        [0.044 * S, 0.022 * S],
        [0.056 * S, 0.058 * S],
        [0.046 * S, 0.095 * S],
        [0.052 * S, L.legH + 0.018 * S],
        [0, L.legH + 0.018 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = markNamedPart(makeMesh(`wardrobe_foot_${tag}`, footGeo, matTrim));
            foot.position.set(sx * (L.cabW * 0.5 - 0.085 * S), 0, sz * (L.cabD * 0.5 - 0.085 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinth = markNamedPart(makeMesh(
        'wardrobe_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036 * S, L.plinthH, L.cabD + 0.036 * S, 0.014 * S, 2, smooth)),
        matTrim
    ));
    plinth.position.set(0, L.plinthY, 0);
    animGroup.add(plinth);

    const drawerCarcass = markNamedPart(makeMesh(
        'wardrobe_drawer_carcass',
        makeRecessedPanel(L.cabW, L.drawerZoneH, L.cabD, L.wallT, L.innerD, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    drawerCarcass.position.set(0, L.drawerY, 0);
    animGroup.add(drawerCarcass);

    const waistMolding = makeMesh(
        'wardrobe_waist_molding',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.028 * S, L.waistH, L.cabD + 0.028 * S, 0.010 * S, 2, smooth)),
        matTrim
    );
    waistMolding.position.set(0, L.waistY, 0);
    animGroup.add(waistMolding);

    const upperCarcass = markNamedPart(makeMesh(
        'wardrobe_upper_carcass',
        makeRecessedPanel(L.cabW, L.upperBodyH, L.cabD, L.wallT, L.innerD, 0.010 * S, { upAxis: '+z' }),
        matWood
    ));
    upperCarcass.position.set(0, L.upperY, 0);
    animGroup.add(upperCarcass);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(
            `wardrobe_side_wainscot_${tag}`,
            makeRecessedPanel(0.018 * S, L.upperBodyH - 0.14 * S, L.cabD - 0.12 * S, 0.042 * S, 0.010 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        sidePanel.position.set(sgn * (L.cabW * 0.5 + 0.004 * S), L.upperY, 0);
        animGroup.add(sidePanel);

        const pilaster = makeMesh(
            `wardrobe_front_pilaster_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.upperBodyH - 0.02 * S, 0.022 * S, 0.006 * S, 2, smooth)),
            matTrim
        );
        pilaster.position.set(sgn * (L.cabW * 0.5 - 0.014 * S), L.upperY, L.cabD * 0.5 + 0.004 * S);
        animGroup.add(pilaster);
    }

    const rearBayW = (L.cabW - 0.14 * S) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rearPanel = makeMesh(
            `wardrobe_rear_wainscot_${tag}`,
            makeRecessedPanel(rearBayW, L.upperBodyH - 0.12 * S, 0.018 * S, 0.040 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }),
            matTrim
        );
        rearPanel.position.set(sgn * (rearBayW * 0.5 + 0.022 * S), L.upperY, -L.cabD * 0.5 - 0.004 * S);
        animGroup.add(rearPanel);

        const rearBracket = makeMesh(
            `wardrobe_rear_bracket_${tag}`,
            makeRoundedBox(0.055 * S, 0.036 * S, 0.028 * S, 0.005 * S, 1, 2.5),
            matBrass
        );
        rearBracket.position.set(sgn * (L.cabW * 0.36), L.corniceBaseY - 0.045 * S, -L.cabD * 0.5 - 0.008 * S);
        animGroup.add(rearBracket);
    }
    const rearSpine = makeMesh(
        'wardrobe_rear_spine',
        makeRoundedBox(0.036 * S, L.upperBodyH + L.drawerZoneH, 0.020 * S, 0.006 * S, 1, 2.5),
        matTrim
    );
    rearSpine.position.set(0, L.drawerY + L.upperBodyH * 0.5 - 0.06 * S, -L.cabD * 0.5 - 0.006 * S);
    animGroup.add(rearSpine);

    const hatShelfY = L.upperY + L.upperBodyH * 0.25;
    const hatShelf = markNamedPart(makeMesh(
        'wardrobe_hat_shelf',
        makeRoundedBox(L.innerW - 0.008 * S, 0.026 * S, L.innerD - 0.05 * S, 0.006 * S, 1, 2.5),
        matWood
    ));
    hatShelf.position.set(0, hatShelfY, -0.015 * S);
    animGroup.add(hatShelf);

    const railY = hatShelfY - 0.085 * S;
    makeStrutBetween(
        'wardrobe_hang_rail',
        [-L.innerW * 0.5, railY, 0.02 * S],
        [L.innerW * 0.5, railY, 0.02 * S],
        0.013 * S, matBrass, { parent: animGroup, embed: 0.014 * S }
    );

    const hangerGeo = makeBeveledExtrude([
        [-0.17 * S, 0], [0, 0.072 * S], [0.17 * S, 0], [0.16 * S, -0.016 * S], [0, 0.048 * S], [-0.16 * S, -0.016 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'z' });
    const hangerOffsets = [-L.innerW * 0.24, 0, L.innerW * 0.22];
    for (const [idx, hx] of hangerOffsets.entries()) {
        const hanger = makeMesh(`wardrobe_hanger_${idx + 1}`, hangerGeo, matTrim);
        hanger.position.set(hx, railY - 0.095 * S, 0.02 * S);
        hanger.rotation.y = Math.PI * 0.5 + (rand() - 0.5) * 0.14;
        const hook = makeMesh(`wardrobe_hanger_hook_${idx + 1}`, makeRoundedBox(0.010 * S, 0.042 * S, 0.026 * S, 0.004 * S, 1, 2.5), matBrass);
        hook.position.set(hx, railY - 0.012 * S, 0.02 * S);
        animGroup.add(hanger, hook);
    }
    hangerGeo.dispose();

    const stackSpecs = [
        { name: 'wardrobe_folded_linen_1', x: -L.innerW * 0.24, y: hatShelfY + 0.045 * S, w: 0.26 * S, h: 0.062 * S, d: 0.28 * S, mat: matLinen },
        { name: 'wardrobe_folded_linen_2', x: -L.innerW * 0.23, y: hatShelfY + 0.104 * S, w: 0.24 * S, h: 0.056 * S, d: 0.26 * S, mat: matLinenAlt },
        { name: 'wardrobe_folded_linen_3', x: L.innerW * 0.20, y: hatShelfY + 0.048 * S, w: 0.28 * S, h: 0.068 * S, d: 0.29 * S, mat: matLinenAlt }
    ];
    for (const st of stackSpecs) {
        const folded = makeMesh(st.name, makeRoundedBox(st.w, st.h, st.d, 0.018 * S, 2, 2.2), st.mat);
        folded.position.set(st.x, st.y, -0.02 * S);
        folded.rotation.y = (rand() - 0.5) * 0.09;
        animGroup.add(folded);
    }

    const interiorLed = makeMesh(
        'wardrobe_interior_led',
        makeRoundedBox(L.innerW * 0.72, 0.014 * S, 0.020 * S, 0.005 * S, 1, 2.5),
        matGlow, false
    );
    interiorLed.position.set(0, L.corniceBaseY - L.wallT - 0.008 * S, L.cabD * 0.5 - 0.065 * S);
    animGroup.add(interiorLed);

    const drawerBoxW = L.innerW - 0.016 * S;
    const drawerBoxH = L.drawerZoneH - L.wallT * 1.6;
    const drawerBoxD = L.innerD - 0.04 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_bottom_pivot', animGroup, [0, L.drawerY, L.cabD * 0.5 - 0.018 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'wardrobe_drawer_box',
        makeRecessedPanel(drawerBoxW, drawerBoxH, drawerBoxD, 0.020 * S, drawerBoxH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -drawerBoxD * 0.5);
    const drawerFront = makeMesh(
        'wardrobe_drawer_front',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.innerW + 0.018 * S, L.drawerZoneH - 0.024 * S, 0.030 * S, 0.042 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' })),
        matWood
    );
    drawerFront.position.set(0, 0, 0.014 * S);
    const drawerLinen = makeMesh(
        'wardrobe_drawer_linen',
        makeRoundedBox(drawerBoxW * 0.72, drawerBoxH * 0.45, drawerBoxD * 0.68, 0.018 * S, 2, 2.2),
        matLinen
    );
    drawerLinen.position.set(0, -drawerBoxH * 0.12, -drawerBoxD * 0.5);
    drawerOff.add(drawerBox, drawerFront, drawerLinen);

    for (const sgn of [-1, 1]) {
        const pull = makeMesh(
            `wardrobe_drawer_pull_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.026 * S, 0.028 * S, 0.008 * S, 2, 2.4)),
            matBrass
        );
        pull.position.set(sgn * (L.innerW * 0.24), 0, 0.036 * S);
        drawerOff.add(pull);
    }

    const doorHingeX = L.innerW * 0.5 + 0.002 * S;
    const doorHingeZ = L.cabD * 0.5 + 0.004 * S;
    const knobGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.010 * S, 0.014 * S], [0.024 * S, 0.026 * S],
        [0.022 * S, 0.038 * S], [0, 0.042 * S]
    ], 10);
    const hingeGeo = makeLatheProfile([
        [0, -0.028 * S], [0.011 * S, -0.028 * S], [0.011 * S, 0.028 * S], [0, 0.028 * S]
    ], 8);

    for (const sgn of [1, -1]) {
        const isLeft = sgn > 0;
        const tag = isLeft ? 'l' : 'r';
        const openAngle = isLeft ? openAmount * 1.48 : -openAmount * 1.48;
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [sgn * doorHingeX, L.upperY, doorHingeZ], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: isLeft ? [0, 115] : [-115, 0] }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, openAngle, 0], pos: [0, 0, 0] });
        const leafCenterX = -sgn * (L.doorW * 0.5);

        const doorLeaf = markNamedPart(makeMesh(
            `wardrobe_door_${tag}_panel`,
            bakeConvexEdgeHighlight(makeRecessedPanel(L.doorW, L.doorH, L.doorThick, 0.068 * S, 0.015 * S, 0.007 * S, { upAxis: '+z' })),
            matWood
        ));
        doorLeaf.position.set(leafCenterX, 0, L.doorThick * 0.5);
        doorOff.add(doorLeaf);

        if (isLeft) {
            const midRail = makeMesh(
                'wardrobe_door_l_rail',
                makeRoundedBox(L.doorW - 0.11 * S, 0.056 * S, 0.016 * S, 0.005 * S, 1, 2.5),
                matTrim
            );
            midRail.position.set(leafCenterX, -0.06 * S, L.doorThick - 0.006 * S);
            const escutcheon = makeMesh(
                'wardrobe_door_l_escutcheon',
                makeRoundedBox(0.032 * S, 0.088 * S, 0.010 * S, 0.005 * S, 1, 2.5),
                matBrass
            );
            escutcheon.position.set(leafCenterX - L.doorW * 0.38, -0.04 * S, L.doorThick + 0.004 * S);
            doorOff.add(midRail, escutcheon);
        } else {
            const mirrorPlate = markNamedPart(makeMesh(
                'wardrobe_door_r_mirror',
                makeRoundedBox(L.doorW - 0.145 * S, L.doorH - 0.15 * S, 0.012 * S, 0.005 * S, 1, 2.5),
                matMirror
            ));
            mirrorPlate.position.set(leafCenterX, 0, L.doorThick - 0.006 * S);
            doorOff.add(mirrorPlate);
        }

        const knob = makeMesh(`wardrobe_door_${tag}_knob`, knobGeo, matBrass);
        knob.rotation.x = Math.PI * 0.5;
        knob.position.set(leafCenterX - sgn * (L.doorW * 0.38), -0.04 * S, L.doorThick + 0.006 * S);
        doorOff.add(knob);

        for (const hy of [-L.doorH * 0.34, L.doorH * 0.34]) {
            const hingeBarrel = makeMesh(`wardrobe_hinge_${tag}_${hy > 0 ? 'top' : 'bot'}`, hingeGeo, matBrass);
            hingeBarrel.position.set(sgn * (doorHingeX + 0.004 * S), L.upperY + hy, doorHingeZ + 0.004 * S);
            animGroup.add(hingeBarrel);
        }
    }
    knobGeo.dispose();
    hingeGeo.dispose();

    const corniceLower = markNamedPart(makeMesh(
        'wardrobe_cornice_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.044 * S, L.corniceH * 0.52, L.cabD + 0.044 * S, 0.010 * S, 2, smooth)),
        matTrim
    ));
    corniceLower.position.set(0, L.corniceBaseY + L.corniceH * 0.26, 0);
    const corniceUpper = makeMesh(
        'wardrobe_cornice_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.088 * S, L.corniceH * 0.52, L.cabD + 0.088 * S, 0.012 * S, 2, smooth)),
        matWood
    );
    corniceUpper.position.set(0, L.corniceBaseY + L.corniceH * 0.76, 0);
    animGroup.add(corniceLower, corniceUpper);

    mountSurfaceDecal('wardrobe_medallion_decal', corniceLower, matMedallion, [0.044 * S, 0.044 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    if (L.hasCrownCrest) {
        const crestW = L.cabW * 0.64;
        const crestH = 0.145 * S;
        const pediment = markNamedPart(makeMesh(
            'wardrobe_crown_pediment',
            bakeConvexEdgeHighlight(makeBeveledExtrude([
                [-crestW * 0.5, 0],
                [-crestW * 0.38, crestH * 0.55],
                [-crestW * 0.16, crestH * 0.94],
                [0, crestH],
                [crestW * 0.16, crestH * 0.94],
                [crestW * 0.38, crestH * 0.55],
                [crestW * 0.5, 0]
            ], 0.056 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.016 * S })),
            matTrim
        ));
        pediment.position.set(0, L.cabH - 0.010 * S, L.cabD * 0.5 - 0.04 * S);
        animGroup.add(pediment);

        const finialGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.016 * S, 0.020 * S], [0.032 * S, 0.048 * S],
            [0.026 * S, 0.072 * S], [0.010 * S, 0.090 * S], [0, 0.098 * S]
        ], 10);
        const centerFinial = makeMesh('wardrobe_crown_finial_center', finialGeo, matBrass);
        centerFinial.position.set(0, L.cabH + crestH - 0.016 * S, L.cabD * 0.5 - 0.04 * S);
        animGroup.add(centerFinial);
        for (const sgn of [-1, 1]) {
            const sideFinial = makeMesh(`wardrobe_crown_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
            sideFinial.position.set(sgn * (L.cabW * 0.5 - 0.02 * S), L.cabH - 0.006 * S, L.cabD * 0.5 - 0.02 * S);
            animGroup.add(sideFinial);
        }
        finialGeo.dispose();
    }

    addSocket('top_stack', animGroup, [0, L.cabH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, hatShelfY + 0.015 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', drawerOff, [0, -0.02 * S, -drawerBoxD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_wardrobe_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}