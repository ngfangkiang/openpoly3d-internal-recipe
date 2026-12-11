// Asset: desert_carpet | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Woven vinyl-chibi desert carpet diorama with medallion tapestry, corner tassels, optional lounge cushions, lantern, and rolled kilim bundle.

export const meta = {
    id: 'desert_carpet',
    name: 'Desert Carpet',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floor_decor', 'surface_placement', 'night_lantern'],
    sceneTags: ['desert', 'carpet', 'rug', 'arabian', 'textile', 'cushion', 'lantern', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_saffron', options: ['crimson_saffron', 'oasis_teal', 'royal_indigo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        carpetLength: { type: 'number', group: 'proportion', default: 2.2, min: 1.6, max: 2.8, step: 0.2 },
        hasLoungePillows: { type: 'boolean', group: 'structure', default: true },
        hasRolledCorner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Oasis Lounge', values: { colorway: 'crimson_saffron', accentColor: '', carpetLength: 2.2, hasLoungePillows: true, hasRolledCorner: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nomad Rug', values: { colorway: 'oasis_teal', accentColor: '', carpetLength: 1.6, hasLoungePillows: false, hasRolledCorner: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Sultan Carpet', values: { colorway: 'royal_indigo', accentColor: '', carpetLength: 2.8, hasLoungePillows: true, hasRolledCorner: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlit Campfire Rug', values: { colorway: 'crimson_saffron', accentColor: '#FF9E2C', carpetLength: 2.2, hasLoungePillows: true, hasRolledCorner: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bazaar Kilim Display', values: { colorway: 'oasis_teal', accentColor: '#00E5FF', carpetLength: 2.4, hasLoungePillows: false, hasRolledCorner: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['desert_tent_pavilion', 'arabian_brass_lantern', 'oasis_spice_stall', 'sandstone_water_fountain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_saffron', 'oasis_teal', 'royal_indigo'], 'crimson_saffron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const carpetLength = clamp(options.carpetLength, 1.6, 2.8, 2.2);
    const hasLoungePillows = options.hasLoungePillows !== undefined ? Boolean(options.hasLoungePillows) : true;
    const hasRolledCorner = options.hasRolledCorner !== undefined ? Boolean(options.hasRolledCorner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, carpetLength, hasLoungePillows, hasRolledCorner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_saffron: { base: '#A62D38', border: '#E09F3E', field: '#7D1E28', leather: '#5A3A22', fringe: '#EFE0C2', cushion: '#2B6E75', bolster: '#D97B29', brass: '#D4A24C', glow: '#FF9E2C' },
        oasis_teal: { base: '#216B73', border: '#E2B45A', field: '#174E54', leather: '#6E4726', fringe: '#F5E9D3', cushion: '#C94B3B', bolster: '#D4A24C', brass: '#D4A24C', glow: '#FFB84D' },
        royal_indigo: { base: '#2D3A6E', border: '#D4A24C', field: '#1F284F', leather: '#4D3320', fringe: '#EFE4CE', cushion: '#B8334A', bolster: '#3B8C7A', brass: '#E0B45A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_saffron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        carpetW: 1.54 * S,
        carpetD: carpetLength * S,
        underlayH: 0.022 * S,
        bodyH: 0.042 * S,
        fieldH: 0.018 * S,
        carpetTopY: 0.064 * S,
        fringeCount: Math.max(5, Math.round(carpetLength * 3)),
        rTassel: 0.032 * S,
        cushionW: 0.48 * S,
        cushionH: 0.14 * S,
        rBolster: 0.095 * S,
        bolsterLen: 0.50 * S,
        rRoll: 0.098 * S,
        rollLen: 0.64 * S,
        rLantern: 0.088 * S,
        lanternH: 0.30 * S
    });

    const matUnderlay = makeMat('mat_carpet_underlay', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather', weathering: roleProfile.weatheringPreset
    });
    const matCarpet = makeMat('mat_carpet_body', 'primary_surface', {
        color: pal.base, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matField = makeMat('mat_carpet_field', 'cloth_accent', {
        color: pal.field, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBorder = makeMat('mat_carpet_border', 'cloth_accent', {
        color: pal.border, roughness: 0.82, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matFringe = makeMat('mat_carpet_fringe', 'secondary_trim', {
        color: pal.fringe, roughness: 0.84, metalness: 0.02, microKind: 'cloth'
    });
    const matCushion = makeMat('mat_carpet_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBolster = makeMat('mat_carpet_bolster', 'cloth_accent', {
        color: pal.bolster, roughness: 0.84, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_carpet_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#FFEBC2', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const tapestryMat = makeCanvasDecal('mat_carpet_tapestry', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.field;
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.strokeStyle = pal.border;
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);

        ctx2d.strokeStyle = pal.fringe;
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(42, 42, w - 84, h - 84);

        const step = 36;
        ctx2d.fillStyle = pal.border;
        for (let x = 64; x <= w - 64; x += step) {
            for (const y of [58, h - 58]) {
                ctx2d.beginPath();
                ctx2d.moveTo(x, y - 9);
                ctx2d.lineTo(x + 9, y);
                ctx2d.lineTo(x, y + 9);
                ctx2d.lineTo(x - 9, y);
                ctx2d.closePath();
                ctx2d.fill();
            }
        }
        for (let y = 84; y <= h - 84; y += step) {
            for (const x of [58, w - 58]) {
                ctx2d.beginPath();
                ctx2d.moveTo(x, y - 9);
                ctx2d.lineTo(x + 9, y);
                ctx2d.lineTo(x, y + 9);
                ctx2d.lineTo(x - 9, y);
                ctx2d.closePath();
                ctx2d.fill();
            }
        }

        ctx2d.save();
        ctx2d.translate(w * 0.5, h * 0.5);
        ctx2d.scale(0.62, 0.62);
        ctx2d.translate(-w * 0.5, -h * 0.5);
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.field, primaryColor: pal.border, accentColor: pal.fringe, transparentBg: true
        });
        ctx2d.restore();

        ctx2d.fillStyle = 'rgba(255,244,218,0.08)';
        for (let y = 0; y < h; y += 6) {
            ctx2d.fillRect(0, y, w, 2);
        }
    }, { width: 512, height: 512, roughness: 0.86, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_saffron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_carpet_underlay) matByName.mat_carpet_underlay.color.set(p.leather);
        if (matByName.mat_carpet_body) matByName.mat_carpet_body.color.set(p.base);
        if (matByName.mat_carpet_field) matByName.mat_carpet_field.color.set(p.field);
        if (matByName.mat_carpet_border) matByName.mat_carpet_border.color.set(p.border);
        if (matByName.mat_carpet_fringe) matByName.mat_carpet_fringe.color.set(p.fringe);
        if (matByName.mat_carpet_cushion) matByName.mat_carpet_cushion.color.set(p.cushion);
        if (matByName.mat_carpet_bolster) matByName.mat_carpet_bolster.color.set(p.bolster);
        if (matByName.mat_carpet_brass) matByName.mat_carpet_brass.color.set(p.brass);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.26);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
        }
    });

    const underlay = markNamedPart(makeMesh(
        'carpet_underlay',
        makeRoundedBox(L.carpetW + 0.04 * S, L.underlayH, L.carpetD + 0.04 * S, 0.010 * S, 2, 2.4),
        matUnderlay
    ));
    underlay.position.set(0, L.underlayH * 0.5, 0);
    animGroup.add(underlay);

    const bodyMesh = markNamedPart(makeMesh(
        'carpet_main_body',
        makeRoundedBox(L.carpetW, L.bodyH, L.carpetD, 0.016 * S, 2, 2.35),
        matCarpet
    ));
    bodyMesh.position.set(0, L.underlayH - 0.008 * S + L.bodyH * 0.5, 0);
    animGroup.add(bodyMesh);

    const fieldW = L.carpetW - 0.22 * S;
    const fieldD = L.carpetD - 0.24 * S;
    const fieldMesh = markNamedPart(makeMesh(
        'carpet_center_field',
        makeRoundedBox(fieldW, L.fieldH, fieldD, 0.008 * S, 2, 2.45),
        matField
    ));
    fieldMesh.position.set(0, L.carpetTopY - L.fieldH * 0.5, 0);
    animGroup.add(fieldMesh);

    mountSurfaceDecal('carpet_medallion_decal', fieldMesh, tapestryMat, [fieldW * 0.94, fieldD * 0.94], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const selvedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.024 * S, L.carpetD - 0.06 * S, 0.008 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = markNamedPart(makeMesh(`carpet_selvedge_${tag}`, selvedgeGeo, matBorder));
        rail.position.set(sgn * (L.carpetW * 0.5 - 0.02 * S), L.underlayH + L.bodyH * 0.52, 0);
        animGroup.add(rail);
    }
    selvedgeGeo.dispose();

    const fringeGeo = makeRoundedBox(0.042 * S, 0.016 * S, 0.13 * S, 0.006 * S, 1, 2.4);
    const fringeSpanX = L.carpetW - 0.24 * S;
    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        for (let i = 0; i < L.fringeCount; i++) {
            const frac = L.fringeCount > 1 ? (i / (L.fringeCount - 1)) - 0.5 : 0;
            const fx = frac * fringeSpanX;
            const fMesh = makeMesh(`carpet_fringe_${zTag}_${i + 1}`, fringeGeo, matFringe);
            fMesh.position.set(fx, 0.012 * S, sz * (L.carpetD * 0.5 + 0.048 * S));
            fMesh.rotation.y = (rand() - 0.5) * 0.09;
            animGroup.add(fMesh);
        }
    }
    fringeGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rTassel * 0.55, 0], [L.rTassel * 0.68, 0.018 * S],
        [L.rTassel * 0.52, 0.036 * S], [0, 0.036 * S]
    ], 10);
    const skirtGeo = makeLatheProfile([
        [0, 0], [L.rTassel * 0.95, 0], [L.rTassel * 0.72, 0.065 * S],
        [L.rTassel * 0.45, 0.105 * S], [0, 0.105 * S]
    ], 10);
    const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.018 * S, 0.062 * S, 0.008 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * (L.carpetW * 0.5 - 0.065 * S);
            const cz = sz * (L.carpetD * 0.5 - 0.065 * S);
            const stud = makeMesh(`carpet_corner_stud_${tag}`, studGeo, matBrass);
            stud.position.set(cx, L.underlayH + L.bodyH - 0.002 * S, cz);
            animGroup.add(stud);

            const diagAngle = Math.atan2(sx, sz);
            const tGroup = makeMesh(`tassel_collar_${tag}`, collarGeo, matBrass);
            tGroup.position.set(sx * (L.carpetW * 0.5 + 0.012 * S), 0.026 * S, sz * (L.carpetD * 0.5 + 0.012 * S));
            tGroup.rotation.set(Math.PI * 0.5, 0, -diagAngle);
            animGroup.add(tGroup);

            const skirt = markNamedPart(makeMesh(`tassel_skirt_${tag}`, skirtGeo, matBorder));
            skirt.position.set(sx * (L.carpetW * 0.5 + 0.032 * S), 0.024 * S, sz * (L.carpetD * 0.5 + 0.032 * S));
            skirt.rotation.set(-Math.PI * 0.5, 0, diagAngle);
            animGroup.add(skirt);
        }
    }
    collarGeo.dispose();
    skirtGeo.dispose();
    studGeo.dispose();

    if (hasLoungePillows) {
        const cushX = -L.carpetW * 0.22;
        const cushZ = -L.carpetD * 0.22;
        const cushMesh = markNamedPart(makeMesh(
            'lounge_floor_cushion',
            makeRoundedBox(L.cushionW, L.cushionH, L.cushionW, 0.065 * S, 3, 2.15),
            matCushion
        ));
        cushMesh.position.set(cushX, L.carpetTopY + L.cushionH * 0.5 - 0.012 * S, cushZ);
        cushMesh.rotation.y = 0.14;
        animGroup.add(cushMesh);

        const tuftGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.028 * S, 0.018 * S], [0, 0.024 * S]], 10);
        const tuft = makeMesh('cushion_brass_tuft', tuftGeo, matBrass);
        tuft.position.set(cushX, L.carpetTopY + L.cushionH - 0.014 * S, cushZ);
        animGroup.add(tuft);
        tuftGeo.dispose();

        const bolX = L.carpetW * 0.18;
        const bolZ = -L.carpetD * 0.24;
        const bolGeo = makeLatheProfile([
            [0, -L.bolsterLen * 0.5],
            [L.rBolster * 0.65, -L.bolsterLen * 0.48],
            [L.rBolster, -L.bolsterLen * 0.36],
            [L.rBolster * 1.04, 0],
            [L.rBolster, L.bolsterLen * 0.36],
            [L.rBolster * 0.65, L.bolsterLen * 0.48],
            [0, L.bolsterLen * 0.5]
        ], 14);
        const bolster = markNamedPart(makeMesh('lounge_bolster_pillow', bolGeo, matBolster));
        bolster.position.set(bolX, L.carpetTopY + L.rBolster - 0.012 * S, bolZ);
        bolster.rotation.set(0, -0.18, Math.PI * 0.5);
        animGroup.add(bolster);
        bolGeo.dispose();

        const capGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.024 * S, 0.026 * S], [0, 0.032 * S]], 10);
        for (const sgn of [-1, 1]) {
            const cap = makeMesh(`bolster_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matBrass);
            const offX = Math.cos(-0.18) * sgn * (L.bolsterLen * 0.5 - 0.008 * S);
            const offZ = -Math.sin(-0.18) * sgn * (L.bolsterLen * 0.5 - 0.008 * S);
            cap.position.set(bolX + offX, L.carpetTopY + L.rBolster - 0.012 * S, bolZ + offZ);
            cap.rotation.set(0, -0.18, sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
            animGroup.add(cap);
        }
        capGeo.dispose();

        const lanX = L.carpetW * 0.28;
        const lanZ = L.carpetD * 0.26;
        const lanY = L.carpetTopY - 0.008 * S;
        const baseGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 1.05, 0], [L.rLantern * 0.96, 0.026 * S],
            [L.rLantern * 0.78, 0.052 * S], [0, 0.052 * S]
        ], 12);
        const lanBase = markNamedPart(makeMesh('desert_lantern_base', baseGeo, matBrass));
        lanBase.position.set(lanX, lanY, lanZ);
        animGroup.add(lanBase);
        baseGeo.dispose();

        const glassGeo = makeLatheProfile([
            [0, 0.048 * S], [L.rLantern * 0.66, 0.048 * S], [L.rLantern * 0.74, 0.115 * S],
            [L.rLantern * 0.64, 0.185 * S], [0, 0.185 * S]
        ], 12);
        const lanGlass = makeMesh('desert_lantern_glass', glassGeo, matGlass, false);
        lanGlass.position.set(lanX, lanY, lanZ);
        animGroup.add(lanGlass);
        glassGeo.dispose();

        const flameGeo = makeLatheProfile([
            [0, 0.064 * S], [0.022 * S, 0.088 * S], [0.026 * S, 0.115 * S],
            [0.012 * S, 0.152 * S], [0, 0.168 * S]
        ], 10);
        const lanFlame = markNamedPart(makeMesh('desert_lantern_core', flameGeo, matGlow, false));
        lanFlame.position.set(lanX, lanY, lanZ);
        animGroup.add(lanFlame);
        flameGeo.dispose();

        const domeGeo = makeLatheProfile([
            [0, 0.180 * S], [L.rLantern * 0.96, 0.180 * S], [L.rLantern * 0.82, 0.218 * S],
            [L.rLantern * 0.42, 0.262 * S], [0.018 * S, L.lanternH], [0, L.lanternH + 0.012 * S]
        ], 12);
        const lanDome = makeMesh('desert_lantern_dome', domeGeo, matBrass);
        lanDome.position.set(lanX, lanY, lanZ);
        animGroup.add(lanDome);
        domeGeo.dispose();

        for (let k = 0; k < 4; k++) {
            const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
            const px = lanX + Math.cos(ang) * L.rLantern * 0.78;
            const pz = lanZ + Math.sin(ang) * L.rLantern * 0.78;
            makeStrutBetween(
                `lantern_cage_bar_${k + 1}`,
                [px, lanY + 0.044 * S, pz],
                [px, lanY + 0.188 * S, pz],
                0.008 * S,
                matBrass,
                { parent: animGroup, embed: 0.010 * S }
            );
        }
    }

    if (hasRolledCorner) {
        const rollX = -L.carpetW * 0.26;
        const rollZ = L.carpetD * 0.28;
        const rollYaw = 0.24;
        const rollGeo = makeLatheProfile([
            [0, -L.rollLen * 0.5],
            [L.rRoll * 0.88, -L.rollLen * 0.49],
            [L.rRoll, -L.rollLen * 0.44],
            [L.rRoll * 1.02, 0],
            [L.rRoll, L.rollLen * 0.44],
            [L.rRoll * 0.88, L.rollLen * 0.49],
            [0, L.rollLen * 0.5]
        ], 14);
        const rolledRug = markNamedPart(makeMesh('rolled_kilim_bundle', rollGeo, matBorder));
        rolledRug.position.set(rollX, L.carpetTopY + L.rRoll - 0.012 * S, rollZ);
        rolledRug.rotation.set(0, rollYaw, Math.PI * 0.5);
        animGroup.add(rolledRug);
        rollGeo.dispose();

        const strapGeo = makeLatheProfile([
            [0, -0.022 * S], [L.rRoll + 0.010 * S, -0.022 * S],
            [L.rRoll + 0.012 * S, 0], [L.rRoll + 0.010 * S, 0.022 * S], [0, 0.022 * S]
        ], 14);
        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.020 * S, 0.046 * S, 0.006 * S, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const off = sgn * L.rollLen * 0.28;
            const sx = rollX + Math.cos(rollYaw) * off;
            const sz = rollZ - Math.sin(rollYaw) * off;
            const strap = makeMesh(`rolled_kilim_strap_${tag}`, strapGeo, matUnderlay);
            strap.position.set(sx, L.carpetTopY + L.rRoll - 0.012 * S, sz);
            strap.rotation.set(0, rollYaw, Math.PI * 0.5);
            animGroup.add(strap);

            const buckle = makeMesh(`rolled_kilim_buckle_${tag}`, buckleGeo, matBrass);
            buckle.position.set(sx, L.carpetTopY + L.rRoll * 2 - 0.006 * S, sz);
            buckle.rotation.y = rollYaw;
            animGroup.add(buckle);
        }
        strapGeo.dispose();
        buckleGeo.dispose();
    }

    addSocket('tile_center', animGroup, [0, L.carpetTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('front_entry', animGroup, [0, L.carpetTopY, L.carpetD * 0.42], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.carpetTopY, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_desert_carpet_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}