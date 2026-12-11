// Asset: floor_standing_mirror | Pack: interior | OpenPoly3D V1.0 Recipe
// Full-length cheval floor standing mirror with arched beveled frame, tilting trunnions, sliding trinket drawer, and optional slatted shelf.

export const meta = {
    id: 'floor_standing_mirror',
    name: 'Floor Standing Mirror',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['standing_mirror', 'tilting_frame', 'openable_drawer', 'surface_placement'],
    sceneTags: ['mirror', 'furniture', 'interior', 'bedroom', 'dressing', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'nordic_oak', 'matte_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mirrorWidth: { type: 'number', group: 'proportion', default: 0.62, min: 0.48, max: 0.78, step: 0.06 },
        hasStorageShelf: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Cheval Mirror', values: { colorway: 'walnut_brass', accentColor: '', mirrorWidth: 0.62, hasStorageShelf: true, openAmount: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bedroom Mirror', values: { colorway: 'nordic_oak', accentColor: '', mirrorWidth: 0.48, hasStorageShelf: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Dressing Mirror', values: { colorway: 'matte_ebony', accentColor: '', mirrorWidth: 0.78, hasStorageShelf: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Vanity Glow', values: { colorway: 'walnut_brass', accentColor: '#FFB347', mirrorWidth: 0.62, hasStorageShelf: true, openAmount: 0.50, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Minimal Nordic Stand', values: { colorway: 'nordic_oak', accentColor: '#FFF2A6', mirrorWidth: 0.68, hasStorageShelf: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dressing_vanity_table', 'upholstered_bedroom_bench', 'wooden_wardrobe_armoire', 'standing_coat_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'matte_ebony'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mirrorWidth = clamp(options.mirrorWidth, 0.48, 0.78, 0.62);
    const hasStorageShelf = options.hasStorageShelf !== undefined ? Boolean(options.hasStorageShelf) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, mirrorWidth, hasStorageShelf, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: { wood: '#7D512D', woodDark: '#5A381E', trim: '#D4A24C', velvet: '#3A5A4D', mirror: '#D6E8F5', glow: '#FFB347' },
        nordic_oak: { wood: '#D2B084', woodDark: '#A8865C', trim: '#C2CDD8', velvet: '#4A6FA5', mirror: '#E2EFF8', glow: '#FFF2A6' },
        matte_ebony: { wood: '#3A3F47', woodDark: '#252930', trim: '#D8AD5C', velvet: '#8C3B4A', mirror: '#D0E2F0', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const mirrorW = mirrorWidth * S;
    const postHalfSpan = mirrorW * 0.5 + 0.056 * S;
    const L = strictLayout({
        S,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45),
        mirrorW,
        mirrorH: 1.24 * S,
        frameThick: 0.048 * S,
        frameBorder: 0.054 * S,
        postHalfSpan,
        rPost: 0.022 * S,
        postTopY: 1.08 * S,
        footDepth: 0.44 * S,
        footThick: 0.042 * S,
        footH: 0.068 * S,
        trunnionY: 0.95 * S,
        drawerHousingY: 0.19 * S,
        drawerHousingW: (postHalfSpan - 0.020 * S) * 2,
        drawerHousingH: 0.088 * S,
        drawerHousingD: 0.22 * S,
        drawerW: (postHalfSpan - 0.048 * S) * 2,
        drawerH: 0.062 * S,
        drawerD: 0.19 * S,
        drawerStroke: 0.14 * S,
        shelfY: 0.072 * S,
        rKnob: 0.026 * S,
        rBulb: 0.022 * S,
        maxTiltRad: 18 * Math.PI / 180
    });

    const matWood = makeMat('mat_mirror_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_mirror_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood'
    });
    const matTrim = makeMat('mat_mirror_brass', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matVelvet = makeMat('mat_mirror_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matMirror = makeMat('mat_mirror_glass', 'glass_clear', {
        color: pal.mirror, roughness: 0.08, metalness: 0.46, hdrMetalness: 0.94,
        clearcoat: 1.0, clearcoatRoughness: 0.05
    });
    const matGlow = makeMat('mat_mirror_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalMirrorSheen = makeCanvasDecal('mat_mirror_sheen', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const grad = ctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0.0, 'rgba(255,255,255,0.0)');
        grad.addColorStop(0.24, 'rgba(255,255,255,0.0)');
        grad.addColorStop(0.30, 'rgba(255,255,255,0.22)');
        grad.addColorStop(0.36, 'rgba(255,255,255,0.0)');
        grad.addColorStop(0.42, 'rgba(255,255,255,0.12)');
        grad.addColorStop(0.46, 'rgba(255,255,255,0.0)');
        grad.addColorStop(1.0, 'rgba(255,255,255,0.0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
    }, { width: 256, height: 512, transparent: true, roughness: 0.08, metalness: 0.1, polygonOffset: true });

    const decalMakerPlaque = makeCanvasDecal('mat_mirror_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#C9963B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5A3A14';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#382208';
        ctx.font = 'bold 26px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER CHEVAL', w * 0.5, h * 0.38, w - 28);
        ctx.font = '600 18px sans-serif';
        ctx.fillText('EDITION NO. 04', w * 0.5, h * 0.68, w - 28);
    }, { width: 256, height: 128, transparent: false, roughness: 0.28, metalness: 0.52 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mirror_wood) matByName.mat_mirror_wood.color.set(p.wood);
        if (matByName.mat_mirror_wood_dark) matByName.mat_mirror_wood_dark.color.set(p.woodDark);
        if (matByName.mat_mirror_brass) matByName.mat_mirror_brass.color.set(p.trim);
        if (matByName.mat_mirror_velvet) matByName.mat_mirror_velvet.color.set(p.velvet);
        if (matByName.mat_mirror_glass) matByName.mat_mirror_glass.color.set(p.mirror);
        if (matByName.mat_mirror_glow) {
            matByName.mat_mirror_glow.color.set(g);
            setDayEmissive(matByName.mat_mirror_glow, g, 0.18);
            setNightEmissive(matByName.mat_mirror_glow, g, 1.55);
        }
    });

    const buildArchPoints = (halfW, halfH, segs) => {
        const pts = [[-halfW, -halfH], [halfW, -halfH]];
        const archCenterY = halfH - halfW;
        for (let i = 0; i <= segs; i++) {
            const ang = (i / segs) * Math.PI;
            pts.push([Math.cos(ang) * halfW, archCenterY + Math.sin(ang) * halfW]);
        }
        return pts;
    };

    const footPts = [
        [-L.footDepth * 0.5, 0.008 * S],
        [-L.footDepth * 0.36, 0.008 * S],
        [-L.footDepth * 0.16, L.footH * 0.52],
        [L.footDepth * 0.16, L.footH * 0.52],
        [L.footDepth * 0.36, 0.008 * S],
        [L.footDepth * 0.5, 0.008 * S],
        [L.footDepth * 0.44, L.footH * 0.68],
        [L.footDepth * 0.16, L.footH],
        [-L.footDepth * 0.16, L.footH],
        [-L.footDepth * 0.44, L.footH * 0.68]
    ];
    const sleighFootGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(footPts, L.footThick, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }));
    const footPadGeo = makeRoundedBox(L.footThick * 1.12, 0.012 * S, 0.068 * S, 0.004 * S, 1, L.smooth);
    const postGeo = makeLatheProfile([
        [0, 0],
        [L.rPost * 1.25, 0],
        [L.rPost * 1.18, 0.06 * S],
        [L.rPost * 0.96, 0.18 * S],
        [L.rPost * 1.04, L.trunnionY - 0.08 * S],
        [L.rPost * 1.15, L.trunnionY - 0.03 * S],
        [L.rPost * 0.94, L.postTopY - 0.06 * S],
        [L.rPost * 0.85, L.postTopY],
        [0, L.postTopY]
    ], 12);
    const finialGeo = makeLatheProfile([
        [0, 0],
        [L.rPost * 1.12, 0],
        [L.rPost * 0.72, 0.018 * S],
        [L.rPost * 1.18, 0.044 * S],
        [L.rPost * 0.96, 0.068 * S],
        [L.rPost * 0.30, 0.086 * S],
        [0, 0.092 * S]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rPost * 1.40, 0],
        [L.rPost * 1.44, 0.014 * S],
        [L.rPost * 1.24, 0.028 * S],
        [0, 0.028 * S]
    ], 12);
    const rosetteGeo = makeLatheProfile([
        [0, 0],
        [L.rKnob * 0.65, 0],
        [L.rKnob * 0.75, 0.012 * S],
        [L.rKnob, 0.022 * S],
        [L.rKnob * 0.86, 0.036 * S],
        [L.rKnob * 0.36, 0.044 * S],
        [0, 0.046 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postHalfSpan;

        const foot = markNamedPart(makeMesh(`stand_sleigh_foot_${tag}`, sleighFootGeo, matWood));
        foot.position.set(px, 0, 0);
        animGroup.add(foot);

        for (const fz of [-1, 1]) {
            const pad = makeMesh(`stand_foot_pad_${tag}_${fz > 0 ? 'f' : 'b'}`, footPadGeo, matTrim);
            pad.position.set(px, 0.006 * S, fz * (L.footDepth * 0.43));
            animGroup.add(pad);
        }

        const post = markNamedPart(makeMesh(`stand_post_${tag}`, postGeo, matWood));
        post.position.set(px, L.footH * 0.55, 0);
        animGroup.add(post);

        const collar = makeMesh(`stand_post_collar_${tag}`, collarGeo, matTrim);
        collar.position.set(px, L.footH * 0.94, 0);
        animGroup.add(collar);

        const finial = markNamedPart(makeMesh(`stand_post_finial_${tag}`, finialGeo, matTrim));
        finial.position.set(px, L.footH * 0.55 + L.postTopY - 0.004 * S, 0);
        animGroup.add(finial);

        const bushing = makeMesh(`trunnion_bushing_${tag}`, collarGeo, matTrim);
        bushing.rotation.z = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        bushing.position.set(px - sgn * (L.rPost * 0.65), L.trunnionY, 0);
        animGroup.add(bushing);

        makeStrutBetween(
            `trunnion_axle_${tag}`,
            [px + sgn * 0.012 * S, L.trunnionY, 0],
            [sgn * (L.mirrorW * 0.5 - 0.016 * S), L.trunnionY, 0],
            0.011 * S,
            matTrim,
            { parent: animGroup, embed: 0.015 * S }
        );

        const knob = markNamedPart(makeMesh(`trunnion_knob_${tag}`, rosetteGeo, matTrim));
        knob.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        knob.position.set(px + sgn * (L.rPost * 0.85), L.trunnionY, 0);
        animGroup.add(knob);
    }
    sleighFootGeo.dispose();
    footPadGeo.dispose();
    postGeo.dispose();
    finialGeo.dispose();
    collarGeo.dispose();
    rosetteGeo.dispose();

    const drawerHousing = markNamedPart(makeMesh(
        'stand_drawer_housing',
        makeRecessedPanel(L.drawerHousingW, L.drawerHousingH, L.drawerHousingD, 0.016 * S, L.drawerHousingD * 0.82, 0.006 * S, { upAxis: '+z' }),
        matWood
    ));
    drawerHousing.position.set(0, L.drawerHousingY, 0);
    animGroup.add(drawerHousing);

    const housingTopCap = makeMesh(
        'stand_drawer_top_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerHousingW + 0.016 * S, 0.018 * S, L.drawerHousingD + 0.016 * S, 0.006 * S, 2, L.smooth)),
        matWood
    );
    housingTopCap.position.set(0, L.drawerHousingY + L.drawerHousingH * 0.5 + 0.006 * S, 0);
    animGroup.add(housingTopCap);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_base_pivot', animGroup, [0, L.drawerHousingY, L.drawerHousingD * 0.5 - 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_base_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'stand_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.014 * S, L.drawerH * 0.72, 0.004 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerVelvet = makeMesh(
        'stand_drawer_liner',
        makeRoundedBox(L.drawerW - 0.032 * S, 0.008 * S, L.drawerD - 0.032 * S, 0.003 * S, 1, L.smooth),
        matVelvet
    );
    drawerVelvet.position.set(0, -L.drawerH * 0.24, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'stand_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.008 * S, 0.018 * S, 0.005 * S, 2, L.smooth)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.006 * S);

    const drawerPull = makeMesh(
        'stand_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.016 * S, 0.020 * S, 0.005 * S, 1, L.smooth)),
        matTrim
    );
    drawerPull.position.set(0, 0, 0.022 * S);
    drawerOff.add(drawerBox, drawerVelvet, drawerFront, drawerPull);

    if (hasStorageShelf) {
        const shelfSpanW = (L.postHalfSpan - L.footThick * 0.35) * 2;
        const slatGeo = makeRoundedBox(shelfSpanW, 0.016 * S, 0.056 * S, 0.005 * S, 2, L.smooth);
        for (const [idx, sz] of [-0.095 * S, 0, 0.095 * S].entries()) {
            const slat = markNamedPart(makeMesh(`stand_shelf_slat_${idx + 1}`, slatGeo, matWood));
            slat.position.set(0, L.shelfY, sz);
            animGroup.add(slat);
        }
        slatGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `stand_shelf_rail_${tag}`,
                [sgn * (L.postHalfSpan - 0.02 * S), L.shelfY - 0.006 * S, -0.14 * S],
                [sgn * (L.postHalfSpan - 0.02 * S), L.shelfY - 0.006 * S, 0.14 * S],
                0.012 * S,
                matWoodDark,
                { parent: animGroup, embed: 0.012 * S }
            );
            makeStrutBetween(
                `stand_coat_peg_${tag}`,
                [sgn * L.postHalfSpan, 0.76 * S, 0],
                [sgn * (L.postHalfSpan + 0.068 * S), 0.79 * S, 0],
                0.008 * S,
                matTrim,
                { parent: animGroup, embed: 0.012 * S }
            );
            const pegTip = makeMesh(`stand_coat_peg_tip_${tag}`, new THREE.SphereGeometry(0.014 * S, 8, 6), matTrim);
            pegTip.position.set(sgn * (L.postHalfSpan + 0.068 * S), 0.79 * S, 0);
            animGroup.add(pegTip);
        }

        const velvetDish = markNamedPart(makeMesh(
            'stand_velvet_tray',
            makeRecessedPanel(L.drawerHousingW * 0.56, 0.024 * S, L.drawerHousingD * 0.68, 0.014 * S, 0.016 * S, 0.004 * S, { upAxis: '+y' }),
            matVelvet
        ));
        velvetDish.position.set(0, L.drawerHousingY + L.drawerHousingH * 0.5 + 0.026 * S, 0);
        animGroup.add(velvetDish);
    }

    const mirrorTiltPivot = markNamedPart(mountPivotAtLocal('mirror_tilt_pivot', animGroup, [0, L.trunnionY, 0], {
        role: 'mirror_tilt', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-20, 12] }, defaultOpenRatio: openAmount
    }));
    const mirrorOff = makeOffsetGroup(mirrorTiltPivot, 'mirror_tilt_offset', { rot: [-openAmount * L.maxTiltRad, 0, 0] });

    const outerHalfW = L.mirrorW * 0.5;
    const outerHalfH = L.mirrorH * 0.5;
    const innerHalfW = outerHalfW - L.frameBorder;
    const innerHalfH = outerHalfH - L.frameBorder;

    const frameOuterPts = buildArchPoints(outerHalfW, outerHalfH, 18);
    const frameHolePts = buildArchPoints(innerHalfW, innerHalfH, 16).reverse();
    const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frameOuterPts, L.frameThick, 0.008 * S, {
        axis: 'z', bevelSegments: 2, holes: [frameHolePts]
    }));
    const mirrorFrame = markNamedPart(makeMesh('mirror_arched_frame', frameGeo, matWood));
    mirrorOff.add(mirrorFrame);

    const filletOuterPts = buildArchPoints(innerHalfW + 0.012 * S, innerHalfH + 0.012 * S, 16);
    const filletHolePts = buildArchPoints(innerHalfW - 0.006 * S, innerHalfH - 0.006 * S, 16).reverse();
    const filletGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(filletOuterPts, 0.012 * S, 0.003 * S, {
        axis: 'z', bevelSegments: 1, holes: [filletHolePts]
    }));
    const mirrorFillet = markNamedPart(makeMesh('mirror_brass_fillet', filletGeo, matTrim));
    mirrorFillet.position.set(0, 0, L.frameThick * 0.5 - 0.008 * S);
    mirrorOff.add(mirrorFillet);

    const glassPts = buildArchPoints(innerHalfW + 0.006 * S, innerHalfH + 0.006 * S, 16);
    const glassGeo = makeBeveledExtrude(glassPts, 0.008 * S, 0.001 * S, { axis: 'z', bevelSegments: 1 });
    const mirrorGlass = markNamedPart(makeMesh('mirror_glass_pane', glassGeo, matMirror));
    mirrorGlass.position.set(0, 0, 0.004 * S);
    mirrorOff.add(mirrorGlass);

    mountSurfaceDecal('mirror_glass_sheen_decal', mirrorGlass, decalMirrorSheen, [innerHalfW * 1.75, innerHalfH * 1.72], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: mirrorOff
    });

    const crownMedallion = makeMesh(
        'mirror_crown_medallion',
        bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.036 * S, 0.016 * S, 0.006 * S, 2, L.smooth)),
        matTrim
    );
    crownMedallion.position.set(0, outerHalfH - 0.018 * S, L.frameThick * 0.5 + 0.006 * S);
    mirrorOff.add(crownMedallion);

    const rearW = L.mirrorW - L.frameBorder * 1.35;
    const rearH = L.mirrorH - L.frameBorder * 2.15;
    const rearPanel = markNamedPart(makeMesh(
        'mirror_rear_backing',
        makeRecessedPanel(rearW, rearH, 0.016 * S, 0.028 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' }),
        matWoodDark
    ));
    rearPanel.position.set(0, -0.04 * S, -L.frameThick * 0.5 + 0.002 * S);
    mirrorOff.add(rearPanel);

    const battenGeo = makeRoundedBox(rearW * 0.92, 0.032 * S, 0.014 * S, 0.004 * S, 1, L.smooth);
    for (const [idx, by] of [-0.24 * S, 0.16 * S].entries()) {
        const batten = makeMesh(`mirror_rear_batten_${idx + 1}`, battenGeo, matWood);
        batten.position.set(0, by, -L.frameThick * 0.5 - 0.008 * S);
        mirrorOff.add(batten);
    }
    battenGeo.dispose();

    const bracketGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.010 * S, 0.003 * S, 1, L.smooth);
    for (const bx of [-1, 1]) {
        for (const by of [-1, 1]) {
            const br = makeMesh(`mirror_rear_bracket_${bx > 0 ? 'l' : 'r'}_${by > 0 ? 't' : 'b'}`, bracketGeo, matTrim);
            br.position.set(bx * (rearW * 0.44), by * (rearH * 0.42) - 0.04 * S, -L.frameThick * 0.5 - 0.006 * S);
            mirrorOff.add(br);
        }
    }
    bracketGeo.dispose();

    const plaqueFrame = markNamedPart(makeMesh(
        'mirror_maker_plaque',
        makeRoundedBox(0.11 * S, 0.052 * S, 0.010 * S, 0.003 * S, 1, L.smooth),
        matTrim
    ));
    mountOnBounds(plaqueFrame, rearPanel, '-z', -0.002 * S, [0, 0.02 * S, 0], mirrorOff);
    mountSurfaceDecal('mirror_maker_plaque_decal', plaqueFrame, decalMakerPlaque, [0.096 * S, 0.044 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: mirrorOff
    });

    const bulbGeo = new THREE.SphereGeometry(L.rBulb, 10, 8);
    const socketGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.016 * S, 0.016 * S], [0.012 * S, 0.024 * S], [0, 0.024 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (outerHalfW - 0.048 * S);
        const sy = outerHalfH - outerHalfW * 0.48;
        makeStrutBetween(
            `vanity_sconce_arm_${tag}`,
            [sx, sy, L.frameThick * 0.5 - 0.008 * S],
            [sx, sy, L.frameThick * 0.5 + 0.036 * S],
            0.007 * S,
            matTrim,
            { parent: mirrorOff, embed: 0.010 * S }
        );
        const sock = makeMesh(`vanity_sconce_socket_${tag}`, socketGeo, matTrim);
        sock.rotation.x = Math.PI * 0.5;
        sock.position.set(sx, sy, L.frameThick * 0.5 + 0.026 * S);
        const bulb = markNamedPart(makeMesh(`vanity_sconce_bulb_${tag}`, bulbGeo, matGlow, false));
        bulb.position.set(sx, sy, L.frameThick * 0.5 + 0.056 * S);
        mirrorOff.add(sock, bulb);
    }
    bulbGeo.dispose();
    socketGeo.dispose();

    addSocket('tabletop_center', animGroup, [0, L.drawerHousingY + L.drawerHousingH * 0.5 + 0.015 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.drawerD * 0.46], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('top_stack', mirrorOff, [0, outerHalfH, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_mirror_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(mirrorOff, { name: 'col_mirror_frame', type: 'box', parentNode: mirrorOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}