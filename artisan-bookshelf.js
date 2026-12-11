// Asset: artisan_bookshelf | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Cozy Artisan Library Bookshelf (2-4 tiers, recessed lower cabinet + hinged doors, prismatic catalog drawer, optional brass gallery lamp)
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot, drawer_main_pivot) | alignMode: bottom-only

export const meta = {
    id: 'artisan_bookshelf',
    name: 'Artisan Library Bookshelf',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.76, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_door', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bookshelf', 'bookcase', 'furniture', 'interior', 'library', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_walnut', options: ['warm_walnut', 'nordic_oak', 'midnight_mahogany'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.12, min: 0.92, max: 1.36, step: 0.08 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasReadingLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Walnut Library', values: { colorway: 'warm_walnut', widthSpan: 1.12, shelfTiers: 3, hasReadingLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Shelf', values: { colorway: 'nordic_oak', widthSpan: 0.92, shelfTiers: 2, hasReadingLamp: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Archive Open', values: { colorway: 'midnight_mahogany', widthSpan: 1.36, shelfTiers: 4, hasReadingLamp: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Study Glow', values: { colorway: 'midnight_mahogany', widthSpan: 1.20, shelfTiers: 3, hasReadingLamp: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Minimal Oak', values: { colorway: 'nordic_oak', widthSpan: 1.04, shelfTiers: 4, hasReadingLamp: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cozy_reading_armchair', 'artisan_study_desk', 'brass_table_lamp', 'vintage_rolling_ladder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_walnut', 'nordic_oak', 'midnight_mahogany'], 'warm_walnut');
    const widthSpan = clamp(options.widthSpan, 0.92, 1.36, 1.12);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const hasReadingLamp = options.hasReadingLamp !== undefined ? Boolean(options.hasReadingLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasReadingLamp, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_walnut: {
            wood: '#8C5C34', darkWood: '#5E3B1E', brass: '#D4A24C',
            bookA: '#B83A4B', bookB: '#2E5B88', bookC: '#3B7A57', cream: '#F3E8D2',
            ceramic: '#4D908E', glow: '#FF9E2C', plaqueBg: '#3A2516'
        },
        nordic_oak: {
            wood: '#D2AE7E', darkWood: '#A27B4E', brass: '#B8C4D0',
            bookA: '#C95A49', bookB: '#3A6EA5', bookC: '#588157', cream: '#FFF6E5',
            ceramic: '#E09F3E', glow: '#FFF0A8', plaqueBg: '#465260'
        },
        midnight_mahogany: {
            wood: '#5A2E24', darkWood: '#3A1C16', brass: '#DFB15B',
            bookA: '#8E2438', bookB: '#284B7A', bookC: '#2D6A4F', cream: '#EADBC0',
            ceramic: '#C9A227', glow: '#FFB347', plaqueBg: '#231412'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_walnut;
    const smooth = roleProfile.smoothness || 2.4;
    const weath = roleProfile.weatheringPreset || 'subtle';

    const bodyW = widthSpan * S;
    const bodyD = 0.38 * S;
    const wallThick = 0.038 * S;
    const backThick = 0.028 * S;
    const legH = 0.11 * S;
    const plinthH = 0.055 * S;
    const cabH = 0.48 * S;
    const drawerBandH = 0.145 * S;
    const tierH = 0.27 * S;
    const shelfThick = 0.028 * S;
    const upperH = shelfTiers * tierH;
    const crownLowH = 0.036 * S;
    const crownTopH = 0.044 * S;
    const cabBaseY = legH + plinthH;
    const drawerBaseY = cabBaseY + cabH;
    const shelfStartY = drawerBaseY + drawerBandH;
    const crownBaseY = shelfStartY + upperH;
    const totalH = crownBaseY + crownLowH + crownTopH;
    const innerW = bodyW - wallThick * 2;
    const doorGap = 0.008 * S;
    const doorW = (innerW - doorGap * 3) * 0.5;
    const doorH = cabH - wallThick * 1.4;
    const doorThick = 0.026 * S;
    const drawerW = innerW - 0.016 * S;
    const drawerH = drawerBandH - wallThick * 1.15;
    const drawerD = bodyD - backThick - 0.03 * S;
    const drawerStroke = 0.22 * S;

    const L = strictLayout({
        S, bodyW, bodyD, wallThick, backThick, legH, plinthH, cabH, drawerBandH,
        tierH, shelfThick, shelfTiers, upperH, crownLowH, crownTopH,
        cabBaseY, cabCenterY: cabBaseY + cabH * 0.5,
        drawerBaseY, drawerCenterY: drawerBaseY + drawerBandH * 0.5,
        shelfStartY, crownBaseY, totalH, innerW,
        doorGap, doorW, doorH, doorThick,
        drawerW, drawerH, drawerD, drawerStroke,
        rLeg: 0.026 * S, rKnob: 0.014 * S, rVase: 0.042 * S, rOrb: 0.036 * S
    });

    const matWood = makeMat('mat_shelf_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: weath
    });
    const matDarkWood = makeMat('mat_shelf_dark_wood', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: weath
    });
    const matBrass = makeMat('mat_shelf_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBookA = makeMat('mat_book_crimson', 'cloth_accent', {
        color: pal.bookA, roughness: 0.80, metalness: 0.02, microKind: 'leather'
    });
    const matBookB = makeMat('mat_book_navy', 'primary_surface', {
        color: pal.bookB, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBookC = makeMat('mat_book_forest', 'cloth_accent', {
        color: pal.bookC, roughness: 0.82, metalness: 0.02, microKind: 'leather'
    });
    const matCream = makeMat('mat_book_cream', 'secondary_trim', {
        color: pal.cream, roughness: 0.88, metalness: 0.01
    });
    const matCeramic = makeMat('mat_shelf_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.14, metalness: 0.08, clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
    });

    const plaqueDecalMat = makeCanvasDecal('mat_shelf_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 40px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARCHIVE', w * 0.5, h * 0.42, w - 40);
        ctx.font = 'bold 20px Georgia, serif';
        ctx.fillText('VOL. I - IV', w * 0.5, h * 0.74, w - 48);
    }, { width: 256, height: 128, transparent: false, roughness: 0.34, metalness: 0.28 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
        if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
        if (matByName.mat_shelf_dark_wood) matByName.mat_shelf_dark_wood.color.set(p.darkWood);
        if (matByName.mat_shelf_brass) matByName.mat_shelf_brass.color.set(p.brass);
        if (matByName.mat_book_crimson) matByName.mat_book_crimson.color.set(p.bookA);
        if (matByName.mat_book_navy) matByName.mat_book_navy.color.set(p.bookB);
        if (matByName.mat_book_forest) matByName.mat_book_forest.color.set(p.bookC);
        if (matByName.mat_book_cream) matByName.mat_book_cream.color.set(p.cream);
        if (matByName.mat_shelf_ceramic) matByName.mat_shelf_ceramic.color.set(p.ceramic);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_lamp_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_lamp_glow, p.glow, 1.55);
        }
    });

    const staticColTargets = [];

    // 1. Turned Feet + Continuous Plinth Base
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLeg * 0.72, 0], [L.rLeg * 0.82, L.legH * 0.28],
        [L.rLeg * 1.15, L.legH * 0.62], [L.rLeg * 0.96, L.legH + 0.018 * S], [0, L.legH + 0.018 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rLeg * 0.76, 0], [L.rLeg * 0.85, L.legH * 0.30], [0, L.legH * 0.30]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * (L.bodyW * 0.5 - 0.065 * S);
            const lz = sz * (L.bodyD * 0.5 - 0.060 * S);
            const leg = markNamedPart(makeMesh(`shelf_leg_${tag}`, legGeo, matDarkWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`shelf_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    const plinth = markNamedPart(makeMesh(
        'shelf_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.036 * S, L.plinthH, L.bodyD + 0.032 * S, 0.012 * S, 2, smooth)),
        matDarkWood
    ));
    plinth.position.set(0, L.legH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    staticColTargets.push(plinth);

    // 2. Lower Recessed Cabinet Carcass + Interior Props
    const lowerCab = markNamedPart(makeMesh(
        'shelf_lower_cabinet',
        makeRecessedPanel(L.bodyW, L.cabH, L.bodyD, L.wallThick, L.bodyD - L.backThick, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    lowerCab.position.set(0, L.cabCenterY, 0);
    animGroup.add(lowerCab);
    staticColTargets.push(lowerCab);

    const cabInnerShelf = makeMesh(
        'cabinet_inner_shelf',
        makeRoundedBox(L.innerW - 0.012 * S, 0.020 * S, L.bodyD - L.backThick - 0.045 * S, 0.005 * S, 1, smooth),
        matDarkWood
    );
    cabInnerShelf.position.set(0, L.cabCenterY, -0.012 * S);
    const cabStorageBox = makeMesh(
        'cabinet_storage_box',
        makeRoundedBox(L.innerW * 0.36, 0.13 * S, L.bodyD * 0.56, 0.010 * S, 2, smooth),
        matBookB
    );
    cabStorageBox.position.set(-L.innerW * 0.22, L.cabBaseY + L.wallThick + 0.065 * S, -0.01 * S);
    const cabFolioStack = makeMesh(
        'cabinet_folio_stack',
        makeRoundedBox(L.innerW * 0.34, 0.055 * S, L.bodyD * 0.52, 0.007 * S, 1, smooth),
        matCream
    );
    cabFolioStack.position.set(L.innerW * 0.20, L.cabCenterY + 0.010 * S + 0.0275 * S, -0.015 * S);
    animGroup.add(cabInnerShelf, cabStorageBox, cabFolioStack);

    // 3. Hinged Front Double Cabinet Doors (Open Outward Toward +Z)
    const maxDoorRad = (98 * Math.PI) / 180;
    const knobGeo = makeLatheProfile([
        [0, 0], [L.rKnob * 0.45, 0], [L.rKnob * 0.50, 0.010 * S],
        [L.rKnob, 0.018 * S], [L.rKnob * 0.85, 0.026 * S], [0, 0.028 * S]
    ], 10);
    const hingeGeo = makeLatheProfile([
        [0, -0.022 * S], [0.008 * S, -0.022 * S], [0.008 * S, 0.022 * S], [0, 0.022 * S]
    ], 8);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hingeX = sgn * (L.innerW * 0.5 - L.doorGap * 0.5);
        const hingeZ = L.bodyD * 0.5 + 0.004 * S;
        const limitsY = side === 'l' ? [0, 105] : [-105, 0];
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [hingeX, L.cabCenterY, hingeZ], {
            role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: limitsY }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, {
            rot: [0, sgn * openAmount * maxDoorRad, 0]
        });
        const doorPanel = markNamedPart(makeMesh(
            `cabinet_door_${side}`,
            bakeConvexEdgeHighlight(makeRecessedPanel(L.doorW, L.doorH, L.doorThick, 0.040 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' })),
            matWood
        ));
        doorPanel.position.set(-sgn * (L.doorW * 0.5), 0, L.doorThick * 0.5);
        const doorKnob = makeMesh(`cabinet_knob_${side}`, knobGeo, matBrass);
        doorKnob.rotation.x = Math.PI * 0.5;
        doorKnob.position.set(-sgn * (L.doorW - 0.044 * S), 0.02 * S, L.doorThick);
        const hingeTop = makeMesh(`cabinet_hinge_${side}_top`, hingeGeo, matBrass);
        hingeTop.position.set(0, L.doorH * 0.30, 0.006 * S);
        const hingeBot = makeMesh(`cabinet_hinge_${side}_bot`, hingeGeo, matBrass);
        hingeBot.position.set(0, -L.doorH * 0.30, 0.006 * S);
        doorOff.add(doorPanel, doorKnob, hingeTop, hingeBot);
    }
    knobGeo.dispose();
    hingeGeo.dispose();

    // 4. Middle Prismatic Catalog Drawer Band
    const drawerHousing = markNamedPart(makeMesh(
        'shelf_drawer_housing',
        makeRecessedPanel(L.bodyW, L.drawerBandH, L.bodyD, L.wallThick * 0.85, L.bodyD - L.backThick, 0.006 * S, { upAxis: '+z' }),
        matDarkWood
    ));
    drawerHousing.position.set(0, L.drawerCenterY, 0);
    animGroup.add(drawerHousing);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.drawerCenterY, L.bodyD * 0.5 - 0.006 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'catalog_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'catalog_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.006 * S, 2, smooth)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerNote = makeMesh(
        'drawer_interior_notebook',
        makeRoundedBox(L.drawerW * 0.28, 0.018 * S, L.drawerD * 0.48, 0.004 * S, 1, smooth),
        matBookA
    );
    drawerNote.position.set(-L.drawerW * 0.16, -L.drawerH * 0.24, -L.drawerD * 0.44);
    drawerNote.rotation.y = 0.06;
    const labelPlate = makeMesh(
        'drawer_label_plate',
        makeRoundedBox(0.092 * S, 0.036 * S, 0.008 * S, 0.003 * S, 1, smooth),
        matBrass
    );
    labelPlate.position.set(0, 0.004 * S, 0.024 * S);
    drawerOff.add(drawerBox, drawerFront, drawerNote, labelPlate);

    for (const sgn of [-1, 1]) {
        const pull = makeMesh(
            `drawer_pull_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, smooth)),
            matBrass
        );
        pull.position.set(sgn * (L.drawerW * 0.28), 0, 0.026 * S);
        drawerOff.add(pull);
    }

    // 5. Upper Open Bookcase Carcass + Detailed Rear Wainscoting
    for (const sgn of [-1, 1]) {
        const sideWall = markNamedPart(makeMesh(
            `shelf_side_wall_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(L.wallThick, L.upperH + 0.016 * S, L.bodyD, 0.008 * S, 2, smooth),
            matWood
        ));
        sideWall.position.set(sgn * (L.bodyW * 0.5 - L.wallThick * 0.5), L.shelfStartY + L.upperH * 0.5, 0);
        animGroup.add(sideWall);
        staticColTargets.push(sideWall);
    }

    const backPanel = markNamedPart(makeMesh(
        'shelf_rear_wainscoting',
        makeRecessedPanel(L.innerW + 0.012 * S, L.upperH + 0.012 * S, L.backThick, 0.048 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }),
        matDarkWood
    ));
    backPanel.position.set(0, L.shelfStartY + L.upperH * 0.5, -L.bodyD * 0.5 + L.backThick * 0.5);
    const rearRail = makeMesh(
        'shelf_rear_center_rail',
        makeRoundedBox(L.innerW - 0.02 * S, 0.036 * S, 0.012 * S, 0.004 * S, 1, smooth),
        matWood
    );
    rearRail.position.set(0, L.shelfStartY + L.upperH * 0.5, -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(backPanel, rearRail);

    for (const sgn of [-1, 1]) {
        const bracket = makeMesh(
            `rear_wall_bracket_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.034 * S, 0.056 * S, 0.016 * S, 0.004 * S, 1, smooth),
            matBrass
        );
        bracket.position.set(sgn * (L.bodyW * 0.5 - 0.08 * S), L.crownBaseY - 0.05 * S, -L.bodyD * 0.5 - 0.006 * S);
        animGroup.add(bracket);
    }

    // 6. Shelf Planks + Stylized Books & Curated Props
    const bookMats = [matBookA, matBookB, matBookC, matCream, matDarkWood];
    const vaseGeo = makeLatheProfile([
        [0, 0], [L.rVase * 0.65, 0], [L.rVase * 1.02, 0.052 * S],
        [L.rVase * 0.88, 0.115 * S], [L.rVase * 0.44, 0.155 * S],
        [L.rVase * 0.56, 0.185 * S], [0, 0.185 * S]
    ], 12);

    for (let t = 0; t < L.shelfTiers; t++) {
        const plankY = L.shelfStartY + t * L.tierH + L.shelfThick * 0.5;
        const surfaceY = plankY + L.shelfThick * 0.5;
        if (t > 0) {
            const plank = markNamedPart(makeMesh(
                `shelf_plank_${t}`,
                makeRoundedBox(L.innerW + 0.012 * S, L.shelfThick, L.bodyD - L.backThick - 0.010 * S, 0.006 * S, 2, smooth),
                matWood
            ));
            plank.position.set(0, plankY, L.backThick * 0.5);
            animGroup.add(plank);
        }

        const usableW = L.innerW - 0.05 * S;
        const leftStart = -usableW * 0.5;
        const bookCount = Math.max(4, Math.min(7, Math.floor(usableW / (0.095 * S))));
        let cursorX = leftStart + 0.02 * S;
        const leaveRightFocal = (t % 2 === 0);
        const maxBookX = leaveRightFocal ? usableW * 0.16 : usableW * 0.44;

        for (let b = 0; b < bookCount && cursorX < maxBookX; b++) {
            const bw = (0.032 + (b % 3) * 0.009) * S;
            const bh = (0.165 + ((t + b * 2) % 4) * 0.018) * S;
            const bd = (0.195 + ((b + t) % 2) * 0.025) * S;
            const matB = bookMats[(t * 2 + b) % bookMats.length];
            const book = makeMesh(`book_t${t}_${b}`, makeRoundedBox(bw, bh, bd, 0.005 * S, 1, 2.5), matB);
            const tiltZ = (b === bookCount - 1 && !leaveRightFocal) ? -0.14 : (rand() - 0.5) * 0.045;
            book.position.set(cursorX + bw * 0.5, surfaceY + bh * 0.5 - 0.002 * S, -0.01 * S + ((b % 2) * 0.014 * S));
            book.rotation.z = tiltZ;
            animGroup.add(book);
            cursorX += bw + 0.006 * S;
        }

        if (leaveRightFocal && t === 0) {
            const vase = markNamedPart(makeMesh('shelf_ceramic_vase', vaseGeo, matCeramic));
            vase.position.set(usableW * 0.34, surfaceY - 0.002 * S, 0.01 * S);
            animGroup.add(vase);
        } else if (leaveRightFocal) {
            const hStack1 = makeMesh(`book_stack_${t}_a`, makeRoundedBox(0.18 * S, 0.036 * S, 0.14 * S, 0.005 * S, 1, 2.5), matBookB);
            hStack1.position.set(usableW * 0.32, surfaceY + 0.018 * S, 0.01 * S);
            hStack1.rotation.y = 0.08;
            const hStack2 = makeMesh(`book_stack_${t}_b`, makeRoundedBox(0.16 * S, 0.032 * S, 0.13 * S, 0.005 * S, 1, 2.5), matCream);
            hStack2.position.set(usableW * 0.31, surfaceY + 0.052 * S, 0.005 * S);
            hStack2.rotation.y = -0.06;
            const brassOrb = makeMesh(`shelf_brass_orb_${t}`, new THREE.SphereGeometry(L.rOrb, 12, 10), matBrass);
            brassOrb.position.set(usableW * 0.31, surfaceY + 0.068 * S + L.rOrb * 0.85, 0.005 * S);
            animGroup.add(hStack1, hStack2, brassOrb);
        }

        if (hasReadingLamp && t === L.shelfTiers - 1) {
            const bookend = makeMesh('shelf_brass_bookend', makeRoundedBox(0.018 * S, 0.12 * S, 0.12 * S, 0.004 * S, 1, smooth), matBrass);
            bookend.position.set(cursorX + 0.012 * S, surfaceY + 0.06 * S, 0.0);
            animGroup.add(bookend);
        }
    }
    vaseGeo.dispose();

    // 7. Stepped Crown Cornice + Front Archive Plaque
    const crownLow = makeMesh(
        'shelf_crown_lower',
        makeRoundedBox(L.bodyW + 0.030 * S, L.crownLowH, L.bodyD + 0.026 * S, 0.008 * S, 2, smooth),
        matDarkWood
    );
    crownLow.position.set(0, L.crownBaseY + L.crownLowH * 0.5, 0);
    const crownTop = markNamedPart(makeMesh(
        'shelf_crown_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.068 * S, L.crownTopH, L.bodyD + 0.062 * S, 0.012 * S, 2, smooth)),
        matWood
    ));
    crownTop.position.set(0, L.crownBaseY + L.crownLowH + L.crownTopH * 0.5, 0);
    animGroup.add(crownLow, crownTop);
    staticColTargets.push(crownTop);

    const plaqueFrame = markNamedPart(makeMesh(
        'shelf_archive_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.062 * S, 0.014 * S, 0.004 * S, 1, smooth)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, crownTop, '+z', 0.002 * S, [0, -0.006 * S, 0], animGroup);
    mountSurfaceDecal('shelf_archive_plaque_face', plaqueFrame, plaqueDecalMat, [0.142 * S, 0.048 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 8. Optional Top Brass Gallery Reading Lamp
    if (hasReadingLamp) {
        const lampBase = markNamedPart(makeMesh(
            'gallery_lamp_base',
            makeRoundedBox(0.13 * S, 0.022 * S, 0.08 * S, 0.006 * S, 2, smooth),
            matBrass
        ));
        lampBase.position.set(0, L.totalH + 0.010 * S, L.bodyD * 0.16);
        const lampArm = makeMesh(
            'gallery_lamp_arm',
            makeTaperedTube([
                [0, L.totalH + 0.016 * S, L.bodyD * 0.16],
                [0, L.totalH + 0.115 * S, L.bodyD * 0.24],
                [0, L.totalH + 0.125 * S, L.bodyD * 0.58],
                [0, L.totalH + 0.072 * S, L.bodyD * 0.68]
            ], [0.011 * S, 0.010 * S, 0.009 * S, 0.009 * S], 14, 8),
            matBrass
        );
        const lampShade = markNamedPart(makeMesh(
            'gallery_lamp_shade',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.046 * S, 0.064 * S, 0.018 * S, 2, 2.2)),
            matBrass
        ));
        lampShade.position.set(0, L.totalH + 0.058 * S, L.bodyD * 0.69);
        lampShade.rotation.x = 0.28;
        const lampLens = makeMesh(
            'gallery_lamp_diffuser',
            makeRoundedBox(0.24 * S, 0.014 * S, 0.042 * S, 0.005 * S, 1, 2.4),
            matGlow,
            false
        );
        lampLens.position.set(0, L.totalH + 0.040 * S, L.bodyD * 0.685);
        lampLens.rotation.x = 0.28;
        animGroup.add(lampBase, lampArm, lampShade, lampLens);
    }

    // 9. Standard Sockets & Tight Analytical Body Collider
    addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.cabCenterY + 0.012 * S, -0.01 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', drawerOff, [0, -0.01 * S, -L.drawerD * 0.46], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', animGroup, [0, L.shelfStartY + L.shelfThick, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'tome', 'pickup'] });
    addAutoCollider(staticColTargets, { name: 'col_bookshelf_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}