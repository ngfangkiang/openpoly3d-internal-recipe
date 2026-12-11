// Asset: museum_fossil_skeleton | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Royal Curator T-Rex Fossil Skeleton mounted on a wainscoted mahogany museum plinth with
// articulated jaw, sliding curator archive drawer, brass stanchion barrier, and museum spotlights.

export const meta = {
    id: 'museum_fossil_skeleton',
    name: 'Museum Fossil Skeleton',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['exhibit_display', 'openable_drawer', 'articulated_jaw', 'surface_placement'],
    sceneTags: ['museum', 'fossil', 'skeleton', 'dinosaur', 'plinth', 'gallery', 'exhibit', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_mahogany', options: ['royal_mahogany', 'marble_obsidian', 'natural_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.90, min: 1.55, max: 2.25, step: 0.10 },
        exhibitKit: { type: 'select', group: 'structure', default: 'full_gallery', options: ['full_gallery', 'spotlights_only', 'barrier_only', 'minimal_plinth'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Gallery Hero', values: { colorway: 'royal_mahogany', accentColor: '', widthSpan: 1.90, exhibitKit: 'full_gallery', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Plinth Mount', values: { colorway: 'natural_sandstone', accentColor: '', widthSpan: 1.55, exhibitKit: 'minimal_plinth', openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Hall Centerpiece', values: { colorway: 'marble_obsidian', accentColor: '', widthSpan: 2.25, exhibitKit: 'full_gallery', openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'After-Hours Spotlight', values: { colorway: 'royal_mahogany', accentColor: '#FF9E2C', widthSpan: 1.90, exhibitKit: 'spotlights_only', openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Velvet Rope Exhibit', values: { colorway: 'natural_sandstone', accentColor: '#00E5FF', widthSpan: 2.00, exhibitKit: 'barrier_only', openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['museum_glass_vitrine', 'museum_velvet_bench', 'museum_info_kiosk', 'museum_marble_bust'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_mahogany', 'marble_obsidian', 'natural_sandstone'], 'royal_mahogany');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.55, 2.25, 1.90);
    const exhibitKit = pick(options.exhibitKit, ['full_gallery', 'spotlights_only', 'barrier_only', 'minimal_plinth'], 'full_gallery');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, exhibitKit, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_mahogany: {
            plinth: '#5B3224', plinthDark: '#3A1F16', velvet: '#7C1D2A',
            bone: '#E6DAC3', ivory: '#F5EFE0', steel: '#2E343D', brass: '#D4A24C', glow: '#FF9E2C'
        },
        marble_obsidian: {
            plinth: '#303540', plinthDark: '#1E222A', velvet: '#1F3E5A',
            bone: '#DFD6C7', ivory: '#F4F0E6', steel: '#4A5260', brass: '#C8B06A', glow: '#FFF0B8'
        },
        natural_sandstone: {
            plinth: '#A98F6B', plinthDark: '#7C6549', velvet: '#2C5A43',
            bone: '#EFE5CE', ivory: '#FAF4E6', steel: '#3B3F46', brass: '#C99648', glow: '#FFB84D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_mahogany;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasBarrier = exhibitKit === 'full_gallery' || exhibitKit === 'barrier_only';
    const hasSpotlights = exhibitKit === 'full_gallery' || exhibitKit === 'spotlights_only';

    const L = strictLayout({
        S,
        plinthW: widthSpan * S,
        plinthD: 1.04 * S,
        baseH: 0.10 * S,
        bodyH: 0.61 * S,
        crownH: 0.06 * S,
        velvetH: 0.016 * S,
        plinthH: 0.77 * S,
        deckTopY: 0.786 * S,
        drawerW: 0.50 * S,
        drawerH: 0.14 * S,
        drawerD: 0.42 * S,
        drawerStroke: 0.22 * S,
        skelScale: Math.min(widthSpan / 1.90, 1.12) * S,
        rPole: 0.015 * S,
        rRope: 0.017 * S,
        stanchionH: 0.78 * S,
        hasBarrier,
        hasSpotlights
    });

    const sm = roleProfile.smoothness || 2.35;

    const matPlinth = makeMat('mat_plinth_wood', 'wood_natural', {
        color: pal.plinth, roughness: 0.68, metalness: 0.03, weathering: 'subtle'
    });
    const matPlinthDark = makeMat('mat_plinth_dark', 'wood_natural', {
        color: pal.plinthDark, roughness: 0.74, metalness: 0.03
    });
    const matVelvet = makeMat('mat_velvet_deck', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matBone = makeMat('mat_fossil_bone', 'stone_mineral', {
        color: pal.bone, roughness: 0.84, metalness: 0.02, microKind: 'horn_bone', weathering: 'subtle'
    });
    const matIvory = makeMat('mat_fossil_ivory', 'stone_mineral', {
        color: pal.ivory, roughness: 0.58, metalness: 0.04, microKind: 'horn_bone'
    });
    const matSteel = makeMat('mat_steel_armature', 'metal_hardware', {
        color: pal.steel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSocketDark = makeMat('mat_skull_recess', 'secondary_trim', {
        color: '#2B241E', roughness: 0.90, metalness: 0.02
    });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B2115';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = '#F3D08A';
        ctx.textAlign = 'center';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.fillText('TYRANNOSAURUS REX', w * 0.5, h * 0.38, w - 76);
        ctx.fillStyle = '#E6C27A';
        ctx.font = '600 24px sans-serif';
        ctx.fillText('LATE CRETACEOUS · 68 MYA', w * 0.5, h * 0.62, w - 84);
        ctx.fillStyle = '#B89552';
        ctx.font = '20px monospace';
        ctx.fillText('HALL OF PALEONTOLOGY · #042-M', w * 0.5, h * 0.82, w - 84);
    }, {
        width: 512, height: 256, roughness: 0.30, metalness: 0.44, transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_mahogany;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.plinth);
        if (matByName.mat_plinth_dark) matByName.mat_plinth_dark.color.set(p.plinthDark);
        if (matByName.mat_velvet_deck) matByName.mat_velvet_deck.color.set(p.velvet);
        if (matByName.mat_fossil_bone) matByName.mat_fossil_bone.color.set(p.bone);
        if (matByName.mat_fossil_ivory) matByName.mat_fossil_ivory.color.set(p.ivory);
        if (matByName.mat_steel_armature) matByName.mat_steel_armature.color.set(p.steel);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_lamp_glow, g, 0.28);
            setNightEmissive(matByName.mat_lamp_glow, g, 1.65);
        }
    });

    // ---- 1. ROYAL CURATOR MUSEUM PLINTH ----
    const plinthBase = markNamedPart(makeMesh(
        'plinth_foot_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.08 * S, L.baseH, L.plinthD + 0.08 * S, 0.018 * S, 2, sm)),
        matPlinthDark
    ));
    plinthBase.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinthBase);

    const bodyY = L.baseH + L.bodyH * 0.5;
    const plinthBody = markNamedPart(makeMesh(
        'plinth_body_main',
        makeRoundedBox(L.plinthW, L.bodyH, L.plinthD, 0.016 * S, 2, sm),
        matPlinth
    ));
    plinthBody.position.set(0, bodyY, 0);
    animGroup.add(plinthBody);

    const crownY = L.baseH + L.bodyH + L.crownH * 0.5;
    const plinthCrown = markNamedPart(makeMesh(
        'plinth_crown_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.06 * S, L.crownH, L.plinthD + 0.06 * S, 0.015 * S, 2, sm)),
        matPlinthDark
    ));
    plinthCrown.position.set(0, crownY, 0);
    animGroup.add(plinthCrown);

    const velvetDeck = markNamedPart(makeMesh(
        'plinth_velvet_deck',
        makeRoundedBox(L.plinthW - 0.08 * S, L.velvetH, L.plinthD - 0.08 * S, 0.008 * S, 2, 2.4),
        matVelvet
    ));
    velvetDeck.position.set(0, L.plinthH + L.velvetH * 0.5, 0);
    animGroup.add(velvetDeck);

    // Brass corner guards on plinth base
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const shoe = makeMesh(
                `plinth_shoe_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                makeRoundedBox(0.065 * S, L.baseH * 0.85, 0.065 * S, 0.010 * S, 1, 2.4),
                matBrass
            );
            shoe.position.set(sx * (L.plinthW * 0.5 + 0.025 * S), L.baseH * 0.46, sz * (L.plinthD * 0.5 + 0.025 * S));
            animGroup.add(shoe);
        }
    }

    // Side wainscoting panels (+X / -X)
    for (const sgn of [-1, 1]) {
        const sidePanel = makeMesh(
            `plinth_wainscot_${sgn > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.028 * S, L.bodyH * 0.74, L.plinthD * 0.78, 0.045 * S, 0.016 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matPlinthDark
        );
        sidePanel.position.set(sgn * (L.plinthW * 0.5 + 0.006 * S), bodyY, 0);
        animGroup.add(sidePanel);
    }

    // Rear (-Z) service panel, ventilation louvers & brass curator latch for BACK 3/4 richness
    const rearPanel = markNamedPart(makeMesh(
        'plinth_rear_service_panel',
        makeRecessedPanel(L.plinthW * 0.78, L.bodyH * 0.74, 0.030 * S, 0.048 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }),
        matPlinthDark
    ));
    rearPanel.position.set(0, bodyY, -L.plinthD * 0.5 - 0.006 * S);
    animGroup.add(rearPanel);

    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(
            `plinth_rear_louver_${i}`,
            makeRoundedBox(L.plinthW * 0.34, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.4),
            matSteel
        );
        louver.position.set(0, bodyY - 0.10 * S + i * 0.042 * S, -L.plinthD * 0.5 - 0.012 * S);
        louver.rotation.x = 0.25;
        animGroup.add(louver);
    }
    const rearLatch = makeMesh('plinth_rear_latch', makeRoundedBox(0.055 * S, 0.08 * S, 0.022 * S, 0.006 * S, 1, 2.5), matBrass);
    rearLatch.position.set(L.plinthW * 0.28, bodyY + 0.06 * S, -L.plinthD * 0.5 - 0.018 * S);
    animGroup.add(rearLatch);

    // Front (+Z) flanking pilasters & recessed curator archive drawer bay
    const pilasterW = (L.plinthW - L.drawerW - 0.14 * S) * 0.5;
    for (const sgn of [-1, 1]) {
        const pil = makeMesh(
            `plinth_front_panel_${sgn > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(pilasterW, L.bodyH * 0.74, 0.028 * S, 0.036 * S, 0.015 * S, 0.006 * S, { upAxis: '+z' }),
            matPlinthDark
        );
        pil.position.set(sgn * (L.drawerW * 0.5 + 0.04 * S + pilasterW * 0.5), bodyY, L.plinthD * 0.5 + 0.006 * S);
        animGroup.add(pil);
    }

    const drawerBayFrame = makeMesh(
        'plinth_drawer_bay_trim',
        makeRecessedPanel(L.drawerW + 0.05 * S, L.drawerH + 0.04 * S, 0.030 * S, 0.022 * S, 0.022 * S, 0.005 * S, { upAxis: '+z' }),
        matPlinthDark
    );
    const drawerY = L.baseH + L.bodyH * 0.64;
    drawerBayFrame.position.set(0, drawerY, L.plinthD * 0.5 + 0.004 * S);
    animGroup.add(drawerBayFrame);

    // Lower front decorative panel below drawer
    const frontLowerPanel = makeMesh(
        'plinth_front_lower_panel',
        makeRecessedPanel(L.drawerW + 0.04 * S, L.bodyH * 0.30, 0.026 * S, 0.028 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }),
        matPlinthDark
    );
    frontLowerPanel.position.set(0, L.baseH + L.bodyH * 0.24, L.plinthD * 0.5 + 0.006 * S);
    animGroup.add(frontLowerPanel);

    // ---- 2. ARTICULATED CURATOR ARCHIVE DRAWER (prismatic_slide) ----
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_archive_pivot', animGroup, [0, drawerY, L.plinthD * 0.5 + 0.006 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'curator_drawer_box',
        makeRecessedPanel(L.drawerW - 0.016 * S, L.drawerH - 0.012 * S, L.drawerD, 0.018 * S, (L.drawerH - 0.012 * S) * 0.78, 0.005 * S, { upAxis: '+y' }),
        matPlinth
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'curator_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW, L.drawerH, 0.024 * S, 0.008 * S, 2, 2.4)),
        matPlinth
    );
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh(
        'curator_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.026 * S, 0.007 * S, 2, 2.4)),
        matBrass
    );
    drawerPull.position.set(0, 0, 0.026 * S);

    // Inside drawer: Curator field journal + coiled ammonite fossil specimen
    const fieldJournal = makeMesh('curator_field_journal', makeRoundedBox(0.15 * S, 0.024 * S, 0.20 * S, 0.006 * S, 1, 2.4), matVelvet);
    fieldJournal.position.set(-0.09 * S, -0.028 * S, -0.15 * S);
    fieldJournal.rotation.y = 0.08;
    const ammonitePts = [];
    const ammoniteRad = [];
    for (let i = 0; i <= 14; i++) {
        const t = i / 14;
        const ang = t * Math.PI * 3.4;
        const rad = (0.012 + t * 0.044) * S;
        ammonitePts.push([0.10 * S + Math.cos(ang) * rad, -0.026 * S, -0.14 * S + Math.sin(ang) * rad]);
        ammoniteRad.push((0.006 + t * 0.014) * S);
    }
    const ammoniteMesh = makeMesh('curator_ammonite_fossil', makeTaperedTube(ammonitePts, ammoniteRad, 14, 6), matBone);
    drawerOff.add(drawerBox, drawerFront, drawerPull, fieldJournal, ammoniteMesh);

    // ---- 3. FRONT-LEFT MUSEUM BRASS PLAQUE LECTERN (clear of drawer path) ----
    const plaqueX = -L.plinthW * 0.36;
    const plaqueZ = L.plinthD * 0.5 + 0.065 * S;
    const plaqueStand = makeGroup('plaque_lectern_group');
    plaqueStand.position.set(plaqueX, 0, plaqueZ);
    animGroup.add(plaqueStand);

    const plaqueBaseGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.068 * S, 0.022 * S], [0.024 * S, 0.045 * S], [0.016 * S, 0.44 * S], [0, 0.44 * S]], 10);
    const plaquePost = markNamedPart(makeMesh('plaque_brass_post', plaqueBaseGeo, matBrass));
    plaqueStand.add(plaquePost);
    plaqueBaseGeo.dispose();

    // Tie plaque post back into plinth body for zero-floating structural stability
    makeStrutBetween('plaque_brace_strut', [plaqueX, 0.34 * S, plaqueZ], [plaqueX, 0.34 * S, L.plinthD * 0.5 - 0.01 * S], 0.009 * S, matBrass, { parent: animGroup, embed: 0.012 * S });

    const plaqueHeadGroup = makeGroup('plaque_head_tilt');
    plaqueHeadGroup.position.set(0, 0.46 * S, 0.01 * S);
    plaqueHeadGroup.rotation.x = -0.48;
    plaqueStand.add(plaqueHeadGroup);

    const plaqueFrame = markNamedPart(makeMesh(
        'museum_brass_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.18 * S, 0.022 * S, 0.008 * S, 2, 2.4)),
        matBrass
    ));
    plaqueHeadGroup.add(plaqueFrame);
    mountSurfaceDecal('museum_plaque_decal', plaqueFrame, matPlaqueDecal, [0.33 * S, 0.155 * S], {
        face: '+z', surfaceOffset: 0.0045, parent: plaqueHeadGroup
    });

    // ---- 4. HERO T-REX FOSSIL SKELETON & FORGED STEEL ARMATURE ----
    const F = L.skelScale;
    const fossilRoot = makeGroup('fossil_skeleton_mount');
    fossilRoot.position.set(0.02 * S, L.deckTopY, 0.0);
    fossilRoot.rotation.y = 0.48; // Hero 3/4 stance angled toward front-right viewer
    animGroup.add(fossilRoot);

    // Helper for flange discs on velvet deck
    const flangeGeo = makeLatheProfile([[0, -0.01 * F], [0.065 * F, -0.01 * F], [0.065 * F, 0.014 * F], [0.032 * F, 0.026 * F], [0, 0.026 * F]], 10);

    // 4A. Vertebral Spine Column (tail -> pelvis -> torso -> S-curved neck)
    const spinePts = [
        [0, 0.68 * F, -0.96 * F],
        [0, 0.76 * F, -0.74 * F],
        [0, 0.80 * F, -0.50 * F],
        [0, 0.84 * F, -0.24 * F],
        [0, 0.86 * F, -0.02 * F], // pelvis
        [0, 0.89 * F, 0.22 * F],  // mid-thorax
        [0, 0.94 * F, 0.44 * F],  // shoulder
        [0, 1.04 * F, 0.56 * F],  // lower neck
        [0, 1.15 * F, 0.62 * F]   // occipital skull base
    ];
    const spineRads = [0.014 * F, 0.022 * F, 0.030 * F, 0.038 * F, 0.046 * F, 0.044 * F, 0.040 * F, 0.036 * F, 0.034 * F];
    const spineCord = markNamedPart(makeMesh('fossil_spine_column', makeTaperedTube(spinePts, spineRads, 24, 8), matBone));
    fossilRoot.add(spineCord);

    // Individual vertebral neural spines along back & tail
    const spineCurve = new THREE.CatmullRomCurve3(spinePts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
    for (let i = 1; i <= 14; i++) {
        const u = i / 15;
        const pt = spineCurve.getPoint(u);
        const tan = spineCurve.getTangent(u);
        const hSpin = (0.032 + Math.sin(u * Math.PI) * 0.045) * F;
        const dorsal = makeMesh(
            `fossil_vertebra_crest_${i}`,
            makeRoundedBox(0.024 * F, hSpin, 0.038 * F, 0.007 * F, 1, 2.3),
            matBone
        );
        dorsal.position.set(pt.x, pt.y + hSpin * 0.55, pt.z);
        dorsal.rotation.x = -Math.atan2(tan.y, tan.z) - 0.18;
        fossilRoot.add(dorsal);
    }

    // 4B. Sculpted Thoracic Ribcage (7 curved pairs + ventral gastralia/sternum)
    const ribSpecs = [
        { z: 0.43, y: 0.93, w: 0.16, h: 0.24, sweep: -0.05 },
        { z: 0.36, y: 0.91, w: 0.21, h: 0.31, sweep: -0.06 },
        { z: 0.28, y: 0.90, w: 0.24, h: 0.35, sweep: -0.07 },
        { z: 0.20, y: 0.89, w: 0.24, h: 0.34, sweep: -0.07 },
        { z: 0.12, y: 0.88, w: 0.21, h: 0.30, sweep: -0.06 },
        { z: 0.04, y: 0.87, w: 0.17, h: 0.24, sweep: -0.05 },
        { z: -0.03, y: 0.86, w: 0.13, h: 0.18, sweep: -0.04 }
    ];
    for (let i = 0; i < ribSpecs.length; i++) {
        const rb = ribSpecs[i];
        for (const sgn of [-1, 1]) {
            const ribPts = [
                [sgn * 0.022 * F, rb.y * F, rb.z * F],
                [sgn * rb.w * 0.72 * F, (rb.y - rb.h * 0.18) * F, (rb.z + rb.sweep * 0.3) * F],
                [sgn * rb.w * F, (rb.y - rb.h * 0.56) * F, (rb.z + rb.sweep * 0.7) * F],
                [sgn * rb.w * 0.52 * F, (rb.y - rb.h) * F, (rb.z + rb.sweep) * F]
            ];
            const ribMesh = makeMesh(
                `fossil_rib_${sgn > 0 ? 'l' : 'r'}_${i}`,
                makeTaperedTube(ribPts, [0.015 * F, 0.013 * F, 0.011 * F, 0.008 * F], 10, 6),
                matBone
            );
            fossilRoot.add(ribMesh);
        }
    }
    const sternumMesh = makeMesh(
        'fossil_sternum_gastralia',
        makeTaperedTube([[0, 0.63 * F, 0.38 * F], [0, 0.55 * F, 0.20 * F], [0, 0.62 * F, -0.04 * F]], [0.018 * F, 0.022 * F, 0.016 * F], 10, 6),
        matBone
    );
    fossilRoot.add(sternumMesh);

    // 4C. Triradiate Theropod Pelvis (Ilium blades, Pubis, Ischium)
    const iliumPts2D = [[-0.18 * F, 0.02 * F], [-0.06 * F, 0.09 * F], [0.12 * F, 0.08 * F], [0.18 * F, -0.02 * F], [0.06 * F, -0.06 * F], [-0.14 * F, -0.04 * F]];
    const iliumGeo = makeBeveledExtrude(iliumPts2D, 0.032 * F, 0.008 * F, { axis: 'x', cornerRadius: 0.015 * F, bevelSegments: 2 });
    for (const sgn of [-1, 1]) {
        const ilium = markNamedPart(makeMesh(`fossil_pelvis_ilium_${sgn > 0 ? 'l' : 'r'}`, iliumGeo, matBone));
        ilium.position.set(sgn * 0.085 * F, 0.85 * F, -0.05 * F);
        fossilRoot.add(ilium);
        const pubis = makeMesh(
            `fossil_pubis_${sgn > 0 ? 'l' : 'r'}`,
            makeTaperedTube([[sgn * 0.08 * F, 0.80 * F, -0.02 * F], [sgn * 0.06 * F, 0.58 * F, 0.07 * F]], [0.022 * F, 0.018 * F], 6, 6),
            matBone
        );
        const ischium = makeMesh(
            `fossil_ischium_${sgn > 0 ? 'l' : 'r'}`,
            makeTaperedTube([[sgn * 0.08 * F, 0.80 * F, -0.09 * F], [sgn * 0.05 * F, 0.61 * F, -0.22 * F]], [0.020 * F, 0.014 * F], 6, 6),
            matBone
        );
        fossilRoot.add(pubis, ischium);
    }
    iliumGeo.dispose();

    // 4D. Pectoral Scapulae & Iconic Tiny T-Rex Forelimbs
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const scap = makeMesh(
            `fossil_scapula_${tag}`,
            makeTaperedTube([[sgn * 0.13 * F, 0.92 * F, 0.33 * F], [sgn * 0.16 * F, 0.74 * F, 0.44 * F]], [0.022 * F, 0.018 * F], 6, 6),
            matBone
        );
        const humerus = makeMesh(
            `fossil_arm_upper_${tag}`,
            makeTaperedTube([[sgn * 0.16 * F, 0.74 * F, 0.44 * F], [sgn * 0.17 * F, 0.62 * F, 0.40 * F]], [0.016 * F, 0.013 * F], 6, 6),
            matBone
        );
        const forearm = makeMesh(
            `fossil_arm_lower_${tag}`,
            makeTaperedTube([[sgn * 0.17 * F, 0.62 * F, 0.40 * F], [sgn * 0.15 * F, 0.56 * F, 0.49 * F]], [0.013 * F, 0.010 * F], 6, 6),
            matBone
        );
        const claw1 = makeMesh(
            `fossil_hand_claw_a_${tag}`,
            makeTaperedTube([[sgn * 0.15 * F, 0.56 * F, 0.49 * F], [sgn * 0.14 * F, 0.52 * F, 0.54 * F]], [0.007 * F, 0.002 * F], 4, 5),
            matIvory
        );
        const claw2 = makeMesh(
            `fossil_hand_claw_b_${tag}`,
            makeTaperedTube([[sgn * 0.16 * F, 0.56 * F, 0.48 * F], [sgn * 0.165 * F, 0.52 * F, 0.53 * F]], [0.007 * F, 0.002 * F], 4, 5),
            matIvory
        );
        fossilRoot.add(scap, humerus, forearm, claw1, claw2);
    }

    // 4E. Powerful Digitigrade Hind Legs (asymmetric dynamic museum stride, feet planted on deck)
    const legSpecs = [
        { sgn: 1, tag: 'l', hip: [0.11, 0.81, -0.04], knee: [0.16, 0.48, 0.13], ankle: [0.15, 0.22, -0.03], foot: [0.15, 0.025, 0.12] },
        { sgn: -1, tag: 'r', hip: [-0.11, 0.81, -0.05], knee: [-0.16, 0.47, 0.02], ankle: [-0.15, 0.21, -0.16], foot: [-0.15, 0.025, -0.03] }
    ];
    for (const lg of legSpecs) {
        const pHip = lg.hip.map((v) => v * F);
        const pKnee = lg.knee.map((v) => v * F);
        const pAnkle = lg.ankle.map((v) => v * F);
        const pFoot = lg.foot.map((v) => v * F);

        const femur = markNamedPart(makeMesh(`fossil_femur_${lg.tag}`, makeTaperedTube([pHip, pKnee], [0.042 * F, 0.034 * F], 8, 8), matBone));
        const tibia = markNamedPart(makeMesh(`fossil_tibia_${lg.tag}`, makeTaperedTube([pKnee, pAnkle], [0.032 * F, 0.024 * F], 8, 8), matBone));
        const meta = makeMesh(`fossil_metatarsal_${lg.tag}`, makeTaperedTube([pAnkle, pFoot], [0.024 * F, 0.022 * F], 6, 7), matBone);
        const kneeJoint = makeMesh(`fossil_knee_condyle_${lg.tag}`, makeSmoothBlob(0.038 * F, { wSeg: 8, hSeg: 6, amp: 0.08 }), matBone);
        kneeJoint.position.set(pKnee[0], pKnee[1], pKnee[2]);

        // Steel foot clamp bolted into velvet deck
        const footFlange = makeMesh(`armature_foot_clamp_${lg.tag}`, flangeGeo, matSteel);
        footFlange.position.set(pFoot[0], 0.0, pFoot[2]);

        // 3 forward clawed toes + rear dewclaw resting on deck
        for (const toeAng of [-0.36, 0, 0.36]) {
            const toeLen = (toeAng === 0 ? 0.15 : 0.12) * F;
            const tx = pFoot[0] + Math.sin(toeAng) * toeLen;
            const tz = pFoot[2] + Math.cos(toeAng) * toeLen;
            const toe = makeMesh(
                `fossil_toe_${lg.tag}_${toeAng < 0 ? 'i' : toeAng > 0 ? 'o' : 'm'}`,
                makeTaperedTube([pFoot, [tx * 0.5 + pFoot[0] * 0.5, 0.022 * F, tz * 0.5 + pFoot[2] * 0.5], [tx, 0.010 * F, tz]], [0.015 * F, 0.012 * F, 0.004 * F], 6, 6),
                matBone
            );
            const claw = makeMesh(
                `fossil_toe_claw_${lg.tag}_${toeAng < 0 ? 'i' : toeAng > 0 ? 'o' : 'm'}`,
                makeTaperedTube([[tx, 0.012 * F, tz], [tx + Math.sin(toeAng) * 0.035 * F, 0.004 * F, tz + Math.cos(toeAng) * 0.035 * F]], [0.008 * F, 0.002 * F], 4, 5),
                matIvory
            );
            fossilRoot.add(toe, claw);
        }
        const dewClaw = makeMesh(
            `fossil_dewclaw_${lg.tag}`,
            makeTaperedTube([[pFoot[0], 0.045 * F, pFoot[2] - 0.02 * F], [pFoot[0] - lg.sgn * 0.02 * F, 0.025 * F, pFoot[2] - 0.075 * F]], [0.009 * F, 0.003 * F], 4, 5),
            matIvory
        );
        fossilRoot.add(femur, tibia, meta, kneeJoint, footFlange, dewClaw);
    }

    // 4F. Iconic T-Rex Fossil Skull & Articulated Jaw (jaw_pivot)
    const skullGroup = makeGroup('fossil_skull_assembly');
    skullGroup.position.set(0, 1.15 * F, 0.62 * F);
    skullGroup.rotation.x = 0.16; // Predatory downward gaze toward museum guests
    fossilRoot.add(skullGroup);

    const craniumPts2D = [
        [-0.08 * F, -0.06 * F], [-0.09 * F, 0.10 * F], [0.04 * F, 0.13 * F],
        [0.24 * F, 0.10 * F], [0.38 * F, 0.05 * F], [0.40 * F, -0.04 * F],
        [0.14 * F, -0.06 * F], [-0.04 * F, -0.08 * F]
    ];
    const craniumGeo = makeBeveledExtrude(craniumPts2D, 0.19 * F, 0.024 * F, { axis: 'x', cornerRadius: 0.024 * F, bevelSegments: 2 });
    const skullCranium = markNamedPart(makeMesh('fossil_skull_cranium', bakeConvexEdgeHighlight(craniumGeo), matBone));
    skullGroup.add(skullCranium);
    craniumGeo.dispose();

    // Recessed orbital sockets, antorbital fenestrae & lacrimal brow horns
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const orbitRecess = makeMesh(`fossil_skull_orbit_${tag}`, makeSmoothBlob(0.046 * F, { wSeg: 8, hSeg: 6, scaleX: 0.35, scaleY: 1.05, scaleZ: 0.95 }), matSocketDark);
        orbitRecess.position.set(sgn * 0.096 * F, 0.045 * F, 0.06 * F);
        const fenestra = makeMesh(`fossil_skull_fenestra_${tag}`, makeSmoothBlob(0.040 * F, { wSeg: 8, hSeg: 6, scaleX: 0.32, scaleY: 0.78, scaleZ: 1.25 }), matSocketDark);
        fenestra.position.set(sgn * 0.092 * F, 0.025 * F, 0.21 * F);
        const browHorn = makeMesh(`fossil_brow_horn_${tag}`, makeRoundedBox(0.036 * F, 0.034 * F, 0.095 * F, 0.010 * F, 2, 2.3), matBone);
        browHorn.position.set(sgn * 0.084 * F, 0.112 * F, 0.06 * F);
        browHorn.rotation.z = -sgn * 0.22;
        const nasalCrest = makeMesh(`fossil_nasal_ridge_${tag}`, makeRoundedBox(0.032 * F, 0.022 * F, 0.16 * F, 0.008 * F, 1, 2.4), matBone);
        nasalCrest.position.set(sgn * 0.042 * F, 0.098 * F, 0.23 * F);
        skullGroup.add(orbitRecess, fenestra, browHorn, nasalCrest);
    }

    // Upper ivory fangs (5 pairs)
    const toothGeo = makeLatheProfile([[0, 0], [0.008 * F, 0.004 * F], [0.005 * F, 0.026 * F], [0, 0.042 * F]], 6);
    for (let i = 0; i < 5; i++) {
        const tz = (0.14 + i * 0.056) * F;
        for (const sgn of [-1, 1]) {
            const tooth = makeMesh(`fossil_upper_tooth_${sgn > 0 ? 'l' : 'r'}_${i}`, toothGeo, matIvory);
            tooth.position.set(sgn * (0.078 - i * 0.006) * F, -0.048 * F, tz);
            tooth.rotation.x = Math.PI + 0.08;
            skullGroup.add(tooth);
        }
    }

    // Articulated Lower Mandible (jaw_pivot)
    const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', skullGroup, [0, -0.055 * F, 0.02 * F], {
        role: 'jaw_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 32] }, defaultOpenRatio: openAmount
    }));
    const jawOff = makeOffsetGroup(jawPivot, 'jaw_open_offset', { rot: [0.16 + openAmount * 0.36, 0, 0] });

    const jawPts = [
        [-0.082 * F, 0.0, 0.0],
        [-0.072 * F, -0.022 * F, 0.16 * F],
        [-0.042 * F, -0.024 * F, 0.31 * F],
        [0, -0.022 * F, 0.35 * F],
        [0.042 * F, -0.024 * F, 0.31 * F],
        [0.072 * F, -0.022 * F, 0.16 * F],
        [0.082 * F, 0.0, 0.0]
    ];
    const mandibleMesh = markNamedPart(makeMesh('fossil_lower_mandible', makeTaperedTube(jawPts, 0.024 * F, 16, 7), matBone));
    jawOff.add(mandibleMesh);

    for (let i = 0; i < 4; i++) {
        const tz = (0.13 + i * 0.052) * F;
        for (const sgn of [-1, 1]) {
            const lTooth = makeMesh(`fossil_lower_tooth_${sgn > 0 ? 'l' : 'r'}_${i}`, toothGeo, matIvory);
            lTooth.position.set(sgn * (0.068 - i * 0.007) * F, -0.012 * F, tz);
            lTooth.scale.set(0.85, 0.80, 0.85);
            jawOff.add(lTooth);
        }
    }
    toothGeo.dispose();

    // 4G. Forged Steel Museum Support Armature (3 bolted vertical cradles)
    const armaturePoles = [
        { name: 'pelvis', x: 0, z: -0.04 * F, topY: 0.84 * F },
        { name: 'thorax', x: 0, z: 0.24 * F, topY: 0.58 * F },
        { name: 'tail', x: 0, z: -0.62 * F, topY: 0.77 * F }
    ];
    for (const ap of armaturePoles) {
        const flange = makeMesh(`armature_flange_${ap.name}`, flangeGeo, matSteel);
        flange.position.set(ap.x, 0, ap.z);
        fossilRoot.add(flange);
        makeStrutBetween(`armature_pole_${ap.name}`, [ap.x, 0.0, ap.z], [ap.x, ap.topY, ap.z], L.rPole, matSteel, { parent: fossilRoot, embed: 0.018 * F });
        const cradle = makeMesh(`armature_cradle_${ap.name}`, makeRoundedBox(0.09 * F, 0.026 * F, 0.05 * F, 0.008 * F, 1, 2.4), matSteel);
        cradle.position.set(ap.x, ap.topY, ap.z);
        fossilRoot.add(cradle);
    }
    flangeGeo.dispose();

    // ---- 5. OPTIONAL STRUCTURE: BRASS STANCHION & VELVET ROPE BARRIER ----
    if (L.hasBarrier) {
        const stX = L.plinthW * 0.5 + 0.16 * S;
        const stZ = L.plinthD * 0.5 + 0.30 * S;
        const stanchionGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.105 * S, 0.025 * S], [0.065 * S, 0.055 * S],
            [0.020 * S, 0.075 * S], [0.018 * S, L.stanchionH - 0.07 * S],
            [0.032 * S, L.stanchionH - 0.05 * S], [0.022 * S, L.stanchionH - 0.035 * S],
            [0.038 * S, L.stanchionH - 0.012 * S], [0.024 * S, L.stanchionH], [0, L.stanchionH]
        ], 12);

        const corners = [
            { tag: 'fl', x: stX, z: stZ },
            { tag: 'fr', x: -stX, z: stZ },
            { tag: 'br', x: -stX, z: -stZ },
            { tag: 'bl', x: stX, z: -stZ }
        ];
        for (const c of corners) {
            const post = markNamedPart(makeMesh(`stanchion_post_${c.tag}`, stanchionGeo, matBrass));
            post.position.set(c.x, 0, c.z);
            animGroup.add(post);
        }
        stanchionGeo.dispose();

        const ropeY = L.stanchionH - 0.055 * S;
        const ropeEdges = [
            ['front', corners[0], corners[1]],
            ['right', corners[1], corners[2]],
            ['back', corners[2], corners[3]],
            ['left', corners[3], corners[0]]
        ];
        for (const [label, a, b] of ropeEdges) {
            const pts = [];
            for (let i = 0; i <= 10; i++) {
                const t = i / 10;
                const sag = Math.sin(t * Math.PI) * 0.15 * S;
                pts.push([a.x + (b.x - a.x) * t, ropeY - sag, a.z + (b.z - a.z) * t]);
            }
            const rope = makeMesh(`velvet_rope_${label}`, makeTaperedTube(pts, L.rRope, 12, 7), matVelvet);
            animGroup.add(rope);
        }
    }

    // ---- 6. OPTIONAL STRUCTURE: GOOSENECK MUSEUM SPOTLIGHTS ----
    if (L.hasSpotlights) {
        const lampCorners = [
            { tag: 'fl', x: L.plinthW * 0.44, z: L.plinthD * 0.42, aimX: 0.12 * S, aimZ: 0.10 * S },
            { tag: 'br', x: -L.plinthW * 0.44, z: -L.plinthD * 0.42, aimX: -0.08 * S, aimZ: -0.06 * S }
        ];
        const shadeGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0.008 * S], [0.036 * S, 0.055 * S], [0.050 * S, 0.11 * S],
            [0.044 * S, 0.11 * S], [0.030 * S, 0.055 * S], [0, 0.018 * S]
        ], 10);

        for (const lc of lampCorners) {
            const base = makeMesh(`spotlight_base_${lc.tag}`, makeRoundedBox(0.09 * S, 0.026 * S, 0.09 * S, 0.010 * S, 2, 2.4), matBrass);
            base.position.set(lc.x, L.deckTopY + 0.010 * S, lc.z);
            animGroup.add(base);

            const neckPts = [
                [lc.x, L.deckTopY + 0.015 * S, lc.z],
                [lc.x * 1.03, L.deckTopY + 0.34 * S, lc.z * 1.03],
                [lc.x * 0.90, L.deckTopY + 0.56 * S, lc.z * 0.90]
            ];
            const neck = makeMesh(`spotlight_stem_${lc.tag}`, makeTaperedTube(neckPts, [0.012 * S, 0.010 * S, 0.009 * S], 10, 6), matBrass);
            animGroup.add(neck);

            const head = makeGroup(`spotlight_head_${lc.tag}`);
            head.position.set(lc.x * 0.90, L.deckTopY + 0.56 * S, lc.z * 0.90);
            head.lookAt(lc.aimX, L.deckTopY + 0.92 * S, lc.aimZ);
            const shade = markNamedPart(makeMesh(`spotlight_shade_${lc.tag}`, shadeGeo, matSteel));
            shade.rotation.x = Math.PI * 0.5;
            const lens = makeMesh(`spotlight_lens_${lc.tag}`, new THREE.SphereGeometry(0.032 * S, 8, 6), matGlow, false);
            lens.position.set(0, 0, 0.088 * S);
            head.add(shade, lens);
            animGroup.add(head);
        }
        shadeGeo.dispose();
    }

    // ---- 7. SOCKETS & ANALYTICAL COLLIDERS ----
    addSocket('tabletop_center', animGroup, [0, L.deckTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.42], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('mouth_fx', jawOff, [0, 0.01 * F, 0.24 * F], [0, 0, 0], { accepts: ['vfx_status', 'vfx_breath'] });

    addAutoCollider([plinthBase, plinthBody, plinthCrown], { name: 'col_plinth_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([fossilRoot], { name: 'col_fossil_skeleton', type: 'box', parentNode: animGroup, layer: 'prop' });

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