// Asset: library_magazine_stand | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Stepped hardwood library periodical display rack with brass retainer rods, curated magazines,
// recessed sliding back-issue archive drawer (prismatic_slide), and optional brass gallery lamp.

export const meta = {
    id: 'library_magazine_stand',
    name: 'Library Magazine Stand',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['periodical_display', 'openable_drawer', 'reading_light', 'surface_placement'],
    sceneTags: ['library', 'magazine_stand', 'periodicals', 'furniture', 'school_campus', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_oak', options: ['heritage_oak', 'nordic_maple', 'mahogany_club'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.06, min: 0.84, max: 1.32, step: 0.08 },
        tierCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasReadingLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heritage Oak Stand', values: { colorway: 'heritage_oak', widthSpan: 1.06, tierCount: 4, hasReadingLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Maple Rack', values: { colorway: 'nordic_maple', widthSpan: 0.84, tierCount: 3, hasReadingLamp: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Mahogany Archive', values: { colorway: 'mahogany_club', widthSpan: 1.32, tierCount: 5, hasReadingLamp: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Reading Gallery', values: { colorway: 'heritage_oak', widthSpan: 1.08, tierCount: 4, hasReadingLamp: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Nordic 5-Tier', values: { colorway: 'nordic_maple', widthSpan: 1.16, tierCount: 5, hasReadingLamp: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['campus_study_carrel', 'library_book_cart', 'oak_reading_table', 'library_card_catalog'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_oak', 'nordic_maple', 'mahogany_club'], 'heritage_oak');
    const widthSpan = clamp(options.widthSpan, 0.84, 1.32, 1.06);
    const tierCount = clampInt(options.tierCount, 3, 5, 4);
    const hasReadingLamp = options.hasReadingLamp !== undefined ? Boolean(options.hasReadingLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, tierCount, hasReadingLamp, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_oak: {
            wood: '#9C6B3F', woodDark: '#6E4726', brass: '#D4A24C', iron: '#3A414A',
            felt: '#2F5E48', paper: '#F6EFE2', glow: '#FF9E2C',
            magA: '#C93B4B', magB: '#2F6FD6', magC: '#3B8C5A', magD: '#D9822B'
        },
        nordic_maple: {
            wood: '#D6B68B', woodDark: '#9E784B', brass: '#C7B07A', iron: '#4B5461',
            felt: '#36587A', paper: '#FBF7EE', glow: '#FFE599',
            magA: '#2F6FD6', magB: '#E0644B', magC: '#3D9970', magD: '#8D5FD3'
        },
        mahogany_club: {
            wood: '#6A3424', woodDark: '#472016', brass: '#DFB054', iron: '#2A2F36',
            felt: '#5A222A', paper: '#F2E7D3', glow: '#FFB14A',
            magA: '#B8323F', magB: '#2D5A88', magC: '#3B7A57', magD: '#C68B2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_oak;
    const smooth = clamp(roleProfile.smoothness, 2.25, 2.55, 2.40);

    const standW = widthSpan * S;
    const baseD = 0.46 * S;
    const topD = 0.22 * S;
    const legH = 0.095 * S;
    const baseH = 0.30 * S;
    const baseTopY = legH + baseH;
    const rackSpanH = (0.78 + (tierCount - 3) * 0.17) * S;
    const headerH = 0.14 * S;
    const standH = baseTopY + rackSpanH + headerH;
    const cheekThick = 0.036 * S;
    const innerW = standW - cheekThick * 2;
    const backZ = -baseD * 0.5;
    const frontBaseZ = baseD * 0.5;
    const frontTopZ = backZ + topD;

    const L = strictLayout({
        S, tierCount, standW, standH, baseD, topD, legH, baseH, baseTopY,
        rackSpanH, headerH, cheekThick, innerW, backZ, frontBaseZ, frontTopZ,
        drawerW: innerW - 0.056 * S,
        drawerH: baseH - 0.068 * S,
        drawerD: baseD - 0.09 * S,
        drawerStroke: 0.28 * S,
        rRod: 0.0065 * S,
        rBolt: 0.011 * S
    });

    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_stand_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_stand_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
    });
    const matFelt = makeMat('mat_stand_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matPaper = makeMat('mat_mag_paper', 'primary_surface', {
        color: pal.paper, roughness: 0.84, metalness: 0.0
    });
    const matMagA = makeMat('mat_mag_cover_a', 'secondary_trim', { color: pal.magA, roughness: 0.28, metalness: 0.04 });
    const matMagB = makeMat('mat_mag_cover_b', 'secondary_trim', { color: pal.magB, roughness: 0.28, metalness: 0.04 });
    const matMagC = makeMat('mat_mag_cover_c', 'secondary_trim', { color: pal.magC, roughness: 0.28, metalness: 0.04 });
    const matMagD = makeMat('mat_mag_cover_d', 'secondary_trim', { color: pal.magD, roughness: 0.28, metalness: 0.04 });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
    });

    const headerDecalMat = makeCanvasDecal('mat_header_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#241B14';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#DFB054';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = 'rgba(223,176,84,0.45)';
        ctx.lineWidth = 2;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#F6E7C1';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PERIODICALS', w * 0.5, h * 0.44, w - 72);
        ctx.fillStyle = '#DFB054';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('CENTRAL LIBRARY COLLECTION', w * 0.5, h * 0.74, w - 80);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.18, transparent: false });

    const archiveLabelMat = makeCanvasDecal('mat_archive_label_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F5ECD8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 5;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#2C221A';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BACK ISSUES', w * 0.5, h * 0.42, w - 36);
        ctx.fillStyle = '#7A4F2B';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('VOL. I - XII', w * 0.5, h * 0.74, w - 40);
    }, { width: 256, height: 112, roughness: 0.78, metalness: 0.0, transparent: false });

    const coverSpecs = [
        { name: 'mat_cover_science', bg: '#1F3A5F', bar: '#FF9E2C', title: 'SCIENCE', sub: 'QUANTUM & COSMOS', accent: '#6CE5FF' },
        { name: 'mat_cover_design', bg: '#8C2D38', bar: '#F4D35E', title: 'DESIGN', sub: 'MODERN ARCHITECTURE', accent: '#FFF3D6' },
        { name: 'mat_cover_atlas', bg: '#275943', bar: '#E8A849', title: 'ATLAS', sub: 'WORLD HERITAGE', accent: '#A6E3B7' }
    ];
    const coverDecalMats = coverSpecs.map((spec, idx) => makeCanvasDecal(spec.name, (ctx, w, h) => {
        ctx.fillStyle = spec.bg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = spec.bar;
        ctx.fillRect(0, 0, w, 66);
        ctx.fillStyle = '#181A1F';
        ctx.font = 'bold 38px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(spec.title, w * 0.5, 34, w - 24);
        ctx.fillStyle = spec.accent;
        if (idx === 0) {
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.48, 56, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.ellipse(w * 0.5, h * 0.48, 86, 28, -0.45, 0, Math.PI * 2);
            ctx.stroke();
        } else if (idx === 1) {
            ctx.fillRect(42, 112, 74, 134);
            ctx.fillStyle = spec.bar;
            ctx.fillRect(128, 146, 84, 100);
        } else {
            ctx.beginPath();
            ctx.moveTo(34, 240);
            ctx.lineTo(104, 128);
            ctx.lineTo(164, 198);
            ctx.lineTo(206, 152);
            ctx.lineTo(226, 240);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F6EFE2';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText(spec.sub, w * 0.5, h - 72, w - 28);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(24, h - 42, 68, 22);
        ctx.fillStyle = '#1C1C1C';
        for (let b = 0; b < 9; b++) ctx.fillRect(28 + b * 7, h - 40, (b % 2 === 0 ? 3 : 2), 18);
    }, { width: 256, height: 340, roughness: 0.24, metalness: 0.04, transparent: false }));

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_oak;
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_stand_wood_dark) matByName.mat_stand_wood_dark.color.set(p.woodDark);
        if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
        if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
        if (matByName.mat_stand_felt) matByName.mat_stand_felt.color.set(p.felt);
        if (matByName.mat_mag_cover_a) matByName.mat_mag_cover_a.color.set(p.magA);
        if (matByName.mat_mag_cover_b) matByName.mat_mag_cover_b.color.set(p.magB);
        if (matByName.mat_mag_cover_c) matByName.mat_mag_cover_c.color.set(p.magC);
        if (matByName.mat_mag_cover_d) matByName.mat_mag_cover_d.color.set(p.magD);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_lamp_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_lamp_glow, p.glow, 1.55);
        }
    });

    // 1. Turned Feet, Ferrules & Plinth Stretcher Frame (Zero Orphaned Legs)
    const footGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.023 * S, 0.022 * S],
        [0.030 * S, L.legH * 0.72], [0.034 * S, L.legH + 0.015 * S], [0, L.legH + 0.015 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.021 * S, 0], [0.0245 * S, 0.028 * S], [0.022 * S, 0.034 * S], [0, 0.034 * S]
    ], 12);
    const footOffX = L.standW * 0.5 - 0.068 * S;
    const footOffZ = L.baseD * 0.5 - 0.068 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = markNamedPart(makeMesh(`stand_foot_${tag}`, footGeo, matWoodDark));
            foot.position.set(sx * footOffX, 0, sz * footOffZ);
            const fer = makeMesh(`stand_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(sx * footOffX, 0, sz * footOffZ);
            animGroup.add(foot, fer);
        }
    }
    footGeo.dispose();
    ferruleGeo.dispose();

    const plinthFrame = markNamedPart(makeMesh(
        'stand_plinth_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.standW + 0.014 * S, 0.042 * S, L.baseD + 0.014 * S, 0.010 * S, 2, smooth)),
        matWoodDark
    ));
    plinthFrame.position.set(0, L.legH + 0.012 * S, 0);
    animGroup.add(plinthFrame);

    // 2. Lower Archival Cabinet Carcass (True +Z Recessed Cavity for Sliding Drawer)
    const baseCarcass = markNamedPart(makeMesh(
        'stand_base_cabinet',
        makeRecessedPanel(L.innerW + 0.016 * S, L.baseH, L.baseD - 0.016 * S, 0.028 * S, L.baseD * 0.78, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    baseCarcass.position.set(0, L.legH + L.baseH * 0.5, -0.004 * S);
    animGroup.add(baseCarcass);

    const baseLedge = markNamedPart(makeMesh(
        'stand_base_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.standW + 0.024 * S, 0.032 * S, L.baseD + 0.026 * S, 0.009 * S, 2, smooth)),
        matWoodDark
    ));
    baseLedge.position.set(0, L.baseTopY, 0.006 * S);
    animGroup.add(baseLedge);

    // 3. Sliding Back-Issue Archival Drawer (prismatic_slide + Zeroed Pivot + OffsetGroup)
    const drawerPivotY = L.legH + L.baseH * 0.5;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_archive_pivot', animGroup, [0, drawerPivotY, L.frontBaseZ - 0.022 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_archive_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'archive_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.80, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFelt = makeMesh(
        'archive_drawer_felt',
        makeRoundedBox(L.drawerW - 0.042 * S, 0.008 * S, L.drawerD - 0.042 * S, 0.002 * S, 1, 2.5),
        matFelt
    );
    drawerFelt.position.set(0, -L.drawerH * 0.34, -L.drawerD * 0.5);

    const drawerFront = markNamedPart(makeMesh(
        'archive_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.008 * S, 2, smooth)),
        matWood
    ));
    drawerFront.position.set(0, 0, 0.010 * S);

    const labelFrame = makeMesh(
        'archive_label_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.068 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
        matBrass
    );
    mountOnBounds(labelFrame, drawerFront, '+z', 0.002 * S, [0, 0.036 * S, 0], drawerOff);
    mountSurfaceDecal('archive_label_decal', labelFrame, archiveLabelMat, [0.124 * S, 0.052 * S], { face: '+z', surfaceOffset: 0.0035 * S });

    for (const sx of [-1, 1]) {
        const pullX = sx * Math.min(0.26 * S, L.drawerW * 0.32);
        const pullCup = makeMesh(
            `archive_pull_${sx > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.028 * S, 0.026 * S, 0.009 * S, 2, 2.4)),
            matBrass
        );
        pullCup.position.set(pullX, -0.028 * S, 0.030 * S);
        drawerOff.add(pullCup);
    }

    // Back-issue magazine stacks nestled inside the sliding archival drawer
    const stackMats = [matMagA, matMagB, matMagC, matMagD];
    const stackCount = L.drawerW > 0.90 * S ? 3 : 2;
    for (let s = 0; s < stackCount; s++) {
        const sx = (s - (stackCount - 1) * 0.5) * (L.drawerW / (stackCount + 0.15));
        for (let k = 0; k < 3; k++) {
            const flatMag = makeMesh(
                `archive_issue_${s}_${k}`,
                makeRoundedBox(0.21 * S, 0.016 * S, 0.27 * S, 0.004 * S, 1, 2.5),
                stackMats[(s + k) % stackMats.length]
            );
            flatMag.position.set(sx + (rand() - 0.5) * 0.012 * S, -L.drawerH * 0.28 + k * 0.017 * S, -L.drawerD * 0.5 + (rand() - 0.5) * 0.015 * S);
            flatMag.rotation.y = (rand() - 0.5) * 0.12;
            drawerOff.add(flatMag);
        }
    }
    drawerOff.add(drawerBox, drawerFelt, drawerFront);

    // 4. Swept Tapered Hardwood Side Cheeks (makeBeveledExtrude along X)
    const cheekPts = [
        [L.backZ, L.baseTopY - 0.02 * S],
        [L.frontBaseZ - 0.01 * S, L.baseTopY - 0.02 * S],
        [L.frontBaseZ - 0.01 * S, L.baseTopY + 0.06 * S],
        [L.frontTopZ + 0.01 * S, L.baseTopY + L.rackSpanH + 0.02 * S],
        [L.frontTopZ - 0.02 * S, L.standH - 0.02 * S],
        [L.backZ, L.standH - 0.02 * S]
    ];
    const cheekGeo = makeBeveledExtrude(cheekPts, L.cheekThick, 0.008 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 });
    const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.007 * S], [L.rBolt * 0.65, 0.012 * S], [0, 0.012 * S]], 8);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheekX = sgn * (L.standW * 0.5 - L.cheekThick * 0.5);
        const cheek = markNamedPart(makeMesh(`stand_cheek_${tag}`, cheekGeo, matWood));
        cheek.position.set(cheekX, 0, 0);
        animGroup.add(cheek);

        // Side brass decorative reinforcement bolts
        const boltX = sgn * (L.standW * 0.5 + 0.002 * S);
        for (const [bIdx, by] of [L.baseTopY + 0.14 * S, L.baseTopY + L.rackSpanH * 0.55, L.standH - 0.10 * S].entries()) {
            const bolt = makeMesh(`stand_side_bolt_${tag}_${bIdx}`, boltGeo, matBrass);
            bolt.position.set(boltX, by, L.backZ + 0.08 * S);
            bolt.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            animGroup.add(bolt);
        }
    }
    cheekGeo.dispose();
    boltGeo.dispose();

    // 5. Rear Structural Wainscoting Back Panel & Cross-Rails (Back-3/4 Polish)
    const backPanelH = L.rackSpanH + L.headerH;
    const backPanel = markNamedPart(makeMesh(
        'stand_back_wainscot',
        makeRecessedPanel(L.innerW + 0.012 * S, backPanelH, 0.032 * S, 0.042 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }),
        matWoodDark
    ));
    backPanel.position.set(0, L.baseTopY + backPanelH * 0.5, L.backZ + 0.016 * S);
    animGroup.add(backPanel);

    const rearBasePanel = makeMesh(
        'stand_rear_base_panel',
        makeRecessedPanel(L.innerW + 0.012 * S, L.baseH - 0.02 * S, 0.024 * S, 0.032 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
        matWoodDark
    );
    rearBasePanel.position.set(0, L.legH + L.baseH * 0.5, L.backZ + 0.012 * S);
    animGroup.add(rearBasePanel);

    for (const [rIdx, ry] of [L.baseTopY + L.rackSpanH * 0.34, L.baseTopY + L.rackSpanH * 0.72].entries()) {
        const rearRail = makeMesh(
            `stand_rear_rail_${rIdx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.02 * S, 0.036 * S, 0.020 * S, 0.005 * S, 1, 2.5)),
            matWood
        );
        rearRail.position.set(0, ry, L.backZ - 0.006 * S);
        animGroup.add(rearRail);
    }

    // 6. Tiered Slanted Magazine Display Shelves, Brass Retainer Rods & Curated Magazines
    const tierStepY = L.rackSpanH / L.tierCount;
    const tierPitchRad = -0.24; // leans backward cleanly against the A-frame slope
    const magSlotsPerTier = Math.max(3, Math.min(5, Math.floor((L.innerW - 0.06 * S) / (0.215 * S))));
    const magColors = [matMagA, matMagB, matMagC, matMagD];

    for (let t = 0; t < L.tierCount; t++) {
        const frac = (t + 0.5) / L.tierCount;
        const shelfBotY = L.baseTopY + 0.04 * S + t * tierStepY;
        const shelfZ = L.frontBaseZ - 0.055 * S - frac * (L.frontBaseZ - L.frontTopZ - 0.05 * S);
        const shelfBackH = tierStepY * 1.18;

        const shelfBack = markNamedPart(makeMesh(
            `tier_${t + 1}_backboard`,
            makeRoundedBox(L.innerW + 0.012 * S, shelfBackH, 0.018 * S, 0.004 * S, 1, 2.5),
            matWood
        ));
        shelfBack.position.set(0, shelfBotY + shelfBackH * 0.44, shelfZ - 0.036 * S);
        shelfBack.rotation.x = tierPitchRad;
        animGroup.add(shelfBack);

        const shelfLip = markNamedPart(makeMesh(
            `tier_${t + 1}_ledge`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.014 * S, 0.020 * S, 0.088 * S, 0.005 * S, 2, smooth)),
            matWoodDark
        ));
        shelfLip.position.set(0, shelfBotY, shelfZ + 0.012 * S);
        shelfLip.rotation.x = tierPitchRad;
        animGroup.add(shelfLip);

        const rodY = shelfBotY + 0.068 * S;
        const rodZ = shelfZ + 0.044 * S;
        makeStrutBetween(
            `tier_${t + 1}_brass_rod`,
            [-L.innerW * 0.5 - 0.008 * S, rodY, rodZ],
            [L.innerW * 0.5 + 0.008 * S, rodY, rodZ],
            L.rRod,
            matBrass,
            { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
        );

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `tier_${t + 1}_rod_bracket_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (L.innerW * 0.5 - 0.006 * S), rodY, rodZ],
                [sgn * (L.innerW * 0.5 - 0.006 * S), shelfBotY + 0.012 * S, shelfZ + 0.018 * S],
                0.0055 * S,
                matIron,
                { parent: animGroup, embed: 0.008 * S, radialSeg: 6 }
            );
        }

        // Curated magazines resting on each tier behind the brass retainer bar
        const slotPitchX = (L.innerW - 0.05 * S) / magSlotsPerTier;
        for (let m = 0; m < magSlotsPerTier; m++) {
            const mx = (m - (magSlotsPerTier - 1) * 0.5) * slotPitchX + (rand() - 0.5) * 0.008 * S;
            const magW = Math.min(slotPitchX * 0.84, (0.175 + rand() * 0.022) * S);
            const magH = (0.235 + rand() * 0.026) * S;
            const magThick = 0.014 * S;
            const coverMat = magColors[(t * 3 + m) % magColors.length];

            const magGroup = new THREE.Group();
            magGroup.position.set(mx, shelfBotY + magH * 0.5 + 0.010 * S, shelfZ + 0.006 * S);
            magGroup.rotation.set(tierPitchRad + 0.02, (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.055);

            const pageBlock = makeMesh(
                `mag_pages_${t + 1}_${m + 1}`,
                makeRoundedBox(magW - 0.006 * S, magH - 0.006 * S, magThick, 0.002 * S, 1, 2.5),
                matPaper
            );
            const coverMesh = makeMesh(
                `mag_cover_${t + 1}_${m + 1}`,
                makeRoundedBox(magW, magH, 0.005 * S, 0.002 * S, 1, 2.5),
                coverMat
            );
            coverMesh.position.set(0, 0, magThick * 0.5 + 0.001 * S);
            magGroup.add(pageBlock, coverMesh);

            // Apply high-res custom periodical cover art decals to hero magazines
            if ((t + m) % 2 === 0) {
                const decalMat = coverDecalMats[(t + m) % coverDecalMats.length];
                mountSurfaceDecal(
                    `mag_art_${t + 1}_${m + 1}`,
                    coverMesh,
                    decalMat,
                    [magW * 0.90, magH * 0.92],
                    { face: '+z', surfaceOffset: 0.0028 * S, parent: magGroup }
                );
            }
            animGroup.add(magGroup);
        }

        addSocket(`shelf_slot_${t + 1}`, animGroup, [0, shelfBotY + 0.02 * S, shelfZ + 0.01 * S], [tierPitchRad, 0, 0], {
            accepts: ['tome', 'pickup', 'prop_small']
        });
    }

    // 7. Crown Cornice & Periodicals Signboard Header
    const crownCap = markNamedPart(makeMesh(
        'stand_crown_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.standW + 0.036 * S, 0.044 * S, L.topD + 0.034 * S, 0.012 * S, 2, smooth)),
        matWoodDark
    ));
    crownCap.position.set(0, L.standH - 0.016 * S, L.backZ + L.topD * 0.5);
    animGroup.add(crownCap);

    const headerBoard = markNamedPart(makeMesh(
        'stand_header_board',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.012 * S, L.headerH - 0.022 * S, 0.032 * S, 0.008 * S, 2, smooth)),
        matWood
    ));
    headerBoard.position.set(0, L.standH - L.headerH * 0.5 - 0.014 * S, L.frontTopZ - 0.018 * S);
    animGroup.add(headerBoard);

    const signPlaque = markNamedPart(makeMesh(
        'stand_header_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(Math.min(L.innerW - 0.08 * S, 0.64 * S), 0.092 * S, 0.014 * S, 0.004 * S, 1, 2.5)),
        matBrass
    ));
    mountOnBounds(signPlaque, headerBoard, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('stand_header_decal', signPlaque, headerDecalMat, [Math.min(L.innerW - 0.10 * S, 0.60 * S), 0.078 * S], {
        face: '+z', surfaceOffset: 0.0038 * S
    });

    // 8. Optional Brass Library Gallery Reading Lamp + Rear Cable Conduit
    if (hasReadingLamp) {
        const lampHalfW = Math.min(L.innerW * 0.28, 0.24 * S);
        const lampTopY = L.standH + 0.145 * S;
        const lampFwdZ = L.frontTopZ + 0.17 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const armX = sgn * (lampHalfW * 0.72);
            const armPts = [
                [armX, L.standH - 0.004 * S, L.backZ + L.topD * 0.55],
                [armX, L.standH + 0.11 * S, L.backZ + L.topD * 0.65],
                [armX, lampTopY + 0.02 * S, L.frontTopZ + 0.06 * S],
                [armX, lampTopY, lampFwdZ]
            ];
            const armMesh = markNamedPart(makeMesh(
                `lamp_arm_${tag}`,
                makeTaperedTube(armPts, [0.010 * S, 0.009 * S, 0.008 * S, 0.008 * S], 14, 8),
                matBrass
            ));
            const mountCollar = makeMesh(
                `lamp_collar_${tag}`,
                makeRoundedBox(0.044 * S, 0.018 * S, 0.044 * S, 0.005 * S, 1, 2.5),
                matIron
            );
            mountCollar.position.set(armX, L.standH + 0.008 * S, L.backZ + L.topD * 0.55);
            animGroup.add(armMesh, mountCollar);
        }

        const shadeLen = lampHalfW * 2.15;
        const shadeGeo = makeLatheProfile([
            [0, -shadeLen * 0.5],
            [0.026 * S, -shadeLen * 0.48],
            [0.030 * S, -shadeLen * 0.42],
            [0.030 * S, shadeLen * 0.42],
            [0.026 * S, shadeLen * 0.48],
            [0, shadeLen * 0.5]
        ], 14);
        const lampShade = markNamedPart(makeMesh('lamp_gallery_shade', shadeGeo, matBrass));
        lampShade.rotation.z = -Math.PI * 0.5;
        lampShade.position.set(0, lampTopY, lampFwdZ);
        shadeGeo.dispose();

        const lampDiffuser = markNamedPart(makeMesh(
            'lamp_glow_diffuser',
            makeRoundedBox(shadeLen * 0.86, 0.014 * S, 0.026 * S, 0.005 * S, 1, 2.5),
            matGlow,
            false
        ));
        lampDiffuser.position.set(0, lampTopY - 0.024 * S, lampFwdZ - 0.004 * S);
        lampDiffuser.rotation.x = 0.25;
        animGroup.add(lampShade, lampDiffuser);

        // Rear brass power conduit running neatly down the back wainscot
        makeStrutBetween(
            'lamp_rear_conduit',
            [0, L.standH - 0.03 * S, L.backZ - 0.008 * S],
            [0, L.legH + 0.04 * S, L.backZ - 0.008 * S],
            0.006 * S,
            matIron,
            { parent: animGroup, embed: 0.010 * S, radialSeg: 6 }
        );
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.baseTopY + 0.016 * S, L.frontBaseZ - 0.04 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'tome']
    });
    addSocket('top_stack', animGroup, [0, L.standH + 0.006 * S, L.backZ + L.topD * 0.5], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.48], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_magazine_stand_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_archive_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}