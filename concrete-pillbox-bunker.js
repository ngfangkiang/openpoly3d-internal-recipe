// Asset: concrete_pillbox_bunker | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical reinforced-concrete pillbox bunker with recessed firing embrasures, blast vestibule, and optional sandbag berm & comms mast.
export const meta = {
    id: 'concrete_pillbox_bunker',
    name: 'Concrete Pillbox Bunker',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['bunker', 'pillbox', 'concrete', 'fortification', 'military', 'rts', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_concrete', options: ['olive_concrete', 'desert_sandstone', 'arctic_bunker'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.2, step: 0.2 },
        hasSandbagsAndComms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Frontline Pillbox', values: { colorway: 'olive_concrete', accentColor: '', footprintWidth: 4.4, hasSandbagsAndComms: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Casemate', values: { colorway: 'olive_concrete', accentColor: '', footprintWidth: 3.8, hasSandbagsAndComms: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Desert Bastion', values: { colorway: 'desert_sandstone', accentColor: '', footprintWidth: 5.2, hasSandbagsAndComms: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arctic Night Alert', values: { colorway: 'arctic_bunker', accentColor: '#FF5A36', footprintWidth: 4.6, hasSandbagsAndComms: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Desert Monolith', values: { colorway: 'desert_sandstone', accentColor: '#FF9E2C', footprintWidth: 4.8, hasSandbagsAndComms: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['sandbag_barricade_wall', 'tactical_watchtower_post', 'armored_ammo_crate', 'field_radar_dish'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_concrete', 'desert_sandstone', 'arctic_bunker'], 'olive_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.8, 5.2, 4.4);
    const hasSandbagsAndComms = options.hasSandbagsAndComms !== undefined ? Boolean(options.hasSandbagsAndComms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasSandbagsAndComms, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_concrete: {
            concrete: '#82888C', concreteTrim: '#697075', earth: '#6D6455',
            sandbag: '#B5A17E', steel: '#3E4742', brass: '#C49A45',
            foliage: '#4D7C46', glow: '#FF9E2C', stencilBg: '#3D473F', stencilInk: '#E8DFC5'
        },
        desert_sandstone: {
            concrete: '#B8A890', concreteTrim: '#9A8A72', earth: '#A88E68',
            sandbag: '#C9B38C', steel: '#4D4740', brass: '#D4A24C',
            foliage: '#78844A', glow: '#FF8A2B', stencilBg: '#5C4F3E', stencilInk: '#F5E8CC'
        },
        arctic_bunker: {
            concrete: '#B6C0C8', concreteTrim: '#8A96A2', earth: '#DCE5EE',
            sandbag: '#9BA5AE', steel: '#36424E', brass: '#B89A58',
            foliage: '#58756C', glow: '#FF5A36', stencilBg: '#34414D', stencilInk: '#EEF5FB'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = footprintWidth * S;
    const wallD = 3.55 * S;
    const wallH = 2.05 * S;
    const plinthH = 0.24 * S;
    const padH = 0.16 * S;
    const wallBaseY = plinthH + padH - 0.03 * S;
    const roofH = 0.42 * S;
    const roofBaseY = wallBaseY + wallH - 0.05 * S;
    const roofTopY = roofBaseY + roofH;

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.45) * S,
        plinthH,
        plinthD: 5.05 * S,
        padW: wallW + 0.44 * S,
        padH,
        padD: wallD + 0.44 * S,
        wallW,
        wallH,
        wallD,
        wallBaseY,
        wallTaper: 0.92,
        roofW: wallW + 0.36 * S,
        roofH,
        roofD: wallD + 0.40 * S,
        roofBaseY,
        roofTopY,
        crownW: wallW - 0.28 * S,
        crownH: 0.18 * S,
        crownD: wallD - 0.26 * S,
        embW: Math.min(wallW * 0.56, 2.55 * S),
        embH: 0.68 * S,
        embD: 0.38 * S,
        embY: wallBaseY + wallH * 0.60,
        vestW: 1.56 * S,
        vestH: 1.72 * S,
        vestD: 0.66 * S,
        hasSandbagsAndComms: hasSandbagsAndComms ? 1 : 0
    });

    const weatheringMode = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');
    const matConcrete = makeMat('mat_bunker_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: weatheringMode
    });
    const matConcreteTrim = makeMat('mat_bunker_concrete_trim', 'stone_mineral', {
        color: pal.concreteTrim, roughness: 0.85, metalness: 0.03, microKind: 'stone', weathering: weatheringMode
    });
    const matEarth = makeMat('mat_bunker_earth', 'primary_surface', {
        color: pal.earth, roughness: 0.92, metalness: 0.0, microKind: 'stone'
    });
    const matSandbag = makeMat('mat_bunker_sandbag', 'cloth_accent', {
        color: pal.sandbag, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSteel = makeMat('mat_bunker_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matBrass = makeMat('mat_bunker_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matInterior = makeMat('mat_bunker_interior', 'secondary_trim', {
        color: '#1C2026', roughness: 0.90, metalness: 0.02
    });
    const matFoliage = makeMat('mat_bunker_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.84, metalness: 0.02
    });
    const matGlass = makeMat('mat_bunker_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.18, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_bunker_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const stencilMat = makeCanvasDecal('mat_bunker_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.stencilBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.stencilInk;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#D4A24C';
        for (let i = 0; i < 6; i++) {
            const x0 = 28 + i * 78;
            ctx2d.beginPath();
            ctx2d.moveTo(x0, h - 28);
            ctx2d.lineTo(x0 + 34, h - 28);
            ctx2d.lineTo(x0 + 52, h - 62);
            ctx2d.lineTo(x0 + 18, h - 62);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = pal.stencilInk;
        ctx2d.font = 'bold 104px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SEC-04', w * 0.5, h * 0.42, w - 72);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.06, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bunker_concrete) matByName.mat_bunker_concrete.color.set(p.concrete);
        if (matByName.mat_bunker_concrete_trim) matByName.mat_bunker_concrete_trim.color.set(p.concreteTrim);
        if (matByName.mat_bunker_earth) matByName.mat_bunker_earth.color.set(p.earth);
        if (matByName.mat_bunker_sandbag) matByName.mat_bunker_sandbag.color.set(p.sandbag);
        if (matByName.mat_bunker_steel) matByName.mat_bunker_steel.color.set(p.steel);
        if (matByName.mat_bunker_brass) matByName.mat_bunker_brass.color.set(p.brass);
        if (matByName.mat_bunker_foliage) matByName.mat_bunker_foliage.color.set(p.foliage);
        if (matByName.mat_bunker_glow) {
            matByName.mat_bunker_glow.color.set(g);
            setDayEmissive(matByName.mat_bunker_glow, g, 0.18);
            setNightEmissive(matByName.mat_bunker_glow, g, 1.55);
        }
    });

    // Primary base: stepped earth diorama plinth + reinforced concrete pad
    const plinth = markNamedPart(makeMesh('bunker_earth_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.35, 0.96), matEarth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const padMesh = markNamedPart(makeMesh('bunker_concrete_pad', makeRoundedBox(L.padW, L.padH, L.padD, 0.06 * S, 2, 2.45, 0.97), matConcreteTrim));
    padMesh.position.set(0, L.plinthH + L.padH * 0.5 - 0.02 * S, 0);
    animGroup.add(padMesh);

    // Primary casemate body: tapered chamfered reinforced concrete monolith
    const casemateMesh = markNamedPart(makeMesh('bunker_casemate_body', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.28 * S, 2, 2.35, L.wallTaper)), matConcrete));
    casemateMesh.position.set(0, L.wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(casemateMesh);

    // Corner concrete buttresses + horizontal cast-concrete formwork bands
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.wallH * 0.94, 0.56 * S, 0.08 * S, 2, 2.45, 0.86));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`bunker_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matConcreteTrim);
            b.position.set(sx * (L.wallW * 0.44), L.wallBaseY + L.wallH * 0.47, sz * (L.wallD * 0.44));
            animGroup.add(b);
        }
    }
    buttressGeo.dispose();

    for (const [ri, frac] of [[1, 0.28], [2, 0.76]]) {
        const taperAtBand = 1 - (1 - L.wallTaper) * frac;
        const band = makeMesh(`bunker_pour_band_${ri}`, makeRoundedBox(L.wallW * taperAtBand + 0.06 * S, 0.09 * S, L.wallD * taperAtBand + 0.06 * S, 0.03 * S, 1, 2.5), matConcreteTrim);
        band.position.set(0, L.wallBaseY + L.wallH * frac, 0);
        animGroup.add(band);
    }

    // Thick overhanging concrete blast roof + stepped upper parapet crown + front blast visor
    const roofMesh = markNamedPart(makeMesh('bunker_blast_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, L.roofH, L.roofD, 0.14 * S, 2, 2.4, 0.94)), matConcrete));
    roofMesh.position.set(0, L.roofBaseY + L.roofH * 0.5, 0);
    animGroup.add(roofMesh);

    const roofCrown = markNamedPart(makeMesh('bunker_roof_crown', makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.08 * S, 2, 2.45, 0.94), matConcreteTrim));
    roofCrown.position.set(0, L.roofTopY + L.crownH * 0.5 - 0.02 * S, 0);
    animGroup.add(roofCrown);

    const roofVisor = markNamedPart(makeMesh('bunker_roof_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.embW + 0.42 * S, 0.24 * S, 0.46 * S, 0.05 * S, 2, 2.45)), matConcreteTrim));
    roofVisor.position.set(0, L.roofBaseY + 0.14 * S, L.roofD * 0.5 + 0.10 * S);
    animGroup.add(roofVisor);

    mountSurfaceDecal('bunker_front_stencil', roofVisor, stencilMat, [0.84 * S, 0.20 * S], {
        face: '+z', surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: animGroup
    });

    // Roof lifting lugs (4 corners)
    const lugGeo = makeRoundedBox(0.16 * S, 0.14 * S, 0.16 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const lug = makeMesh(`bunker_roof_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matSteel);
            lug.position.set(sx * (L.roofW * 0.42), L.roofTopY + 0.03 * S, sz * (L.roofD * 0.42));
            animGroup.add(lug);
        }
    }
    lugGeo.dispose();

    // Front Hero Firing Embrasure (+Z) — strictly proud of tapered wall surface
    const embBotY = L.embY - L.embH * 0.5;
    const zWallEmb = L.wallD * 0.5 * (1 - (1 - L.wallTaper) * ((embBotY - L.wallBaseY) / L.wallH));
    const embCenterZ = zWallEmb + 0.09 * S;
    const embRecessDepth = 0.22 * S;

    const embHousing = markNamedPart(makeMesh('bunker_embrasure_housing', makeRecessedPanel(L.embW, L.embH, L.embD, 0.14 * S, embRecessDepth, 0.024 * S), matConcreteTrim));
    embHousing.position.set(0, L.embY, embCenterZ);
    animGroup.add(embHousing);

    const embInnerBackZ = embCenterZ + L.embD * 0.5 - embRecessDepth;
    const embDarkBack = makeMesh('bunker_embrasure_back', makeRoundedBox(L.embW - 0.30 * S, L.embH - 0.30 * S, 0.04 * S, 0.01 * S, 1, 2.6), matInterior);
    embDarkBack.position.set(0, L.embY, embInnerBackZ + 0.025 * S);
    animGroup.add(embDarkBack);

    const embGlowStrip = markNamedPart(makeMesh('bunker_embrasure_glow', makeRoundedBox(L.embW - 0.46 * S, 0.14 * S, 0.03 * S, 0.008 * S, 1, 2.6), matGlow, false));
    embGlowStrip.position.set(0, L.embY + 0.03 * S, embInnerBackZ + 0.055 * S);
    animGroup.add(embGlowStrip);

    const mullionGeo = makeRoundedBox(0.08 * S, L.embH - 0.24 * S, 0.12 * S, 0.018 * S, 1, 2.5);
    for (const [mi, mx] of [[1, -L.embW * 0.22], [2, 0], [3, L.embW * 0.22]]) {
        const mul = makeMesh(`bunker_slit_mullion_${mi}`, mullionGeo, matSteel);
        mul.position.set(mx, L.embY, embCenterZ + L.embD * 0.5 - 0.09 * S);
        animGroup.add(mul);
    }
    mullionGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.embH + 0.06 * S, 0.28 * S, 0.03 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`bunker_embrasure_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matSteel);
        cheek.position.set(sgn * (L.embW * 0.5 + 0.06 * S), L.embY, embCenterZ + 0.02 * S);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const embSill = makeMesh('bunker_embrasure_sill', makeRoundedBox(L.embW + 0.26 * S, 0.12 * S, 0.30 * S, 0.03 * S, 1, 2.5), matConcreteTrim);
    embSill.position.set(0, embBotY - 0.04 * S, embCenterZ + 0.06 * S);
    animGroup.add(embSill);

    // Side Observation Loopholes (+X and -X)
    const sideLoopY = L.wallBaseY + L.wallH * 0.62;
    const xWallSide = L.wallW * 0.5 * (1 - (1 - L.wallTaper) * ((sideLoopY - 0.24 * S - L.wallBaseY) / L.wallH));
    for (const [sgn, faceTag] of [[1, '+x'], [-1, '-x']]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const loopX = sgn * (xWallSide + 0.06 * S);
        const loopMesh = makeMesh(`bunker_side_loophole_${sideTag}`, makeRecessedPanel(0.28 * S, 0.48 * S, 1.12 * S, 0.10 * S, 0.16 * S, 0.018 * S, { face: faceTag }), matConcreteTrim);
        loopMesh.position.set(loopX, sideLoopY, 0.15 * S);
        animGroup.add(loopMesh);

        const loopBack = makeMesh(`bunker_side_loophole_back_${sideTag}`, makeRoundedBox(0.04 * S, 0.26 * S, 0.88 * S, 0.008 * S, 1, 2.6), matInterior);
        loopBack.position.set(loopX + sgn * (0.14 * S - 0.16 * S + 0.025 * S), sideLoopY, 0.15 * S);
        animGroup.add(loopBack);
    }

    // Asymmetric Left-Flank Armored Air Intake Box & Conduit Pipe
    const intakeX = xWallSide + 0.12 * S;
    const intakeBox = markNamedPart(makeMesh('bunker_side_intake_box', makeRecessedPanel(0.30 * S, 0.56 * S, 0.68 * S, 0.07 * S, 0.12 * S, 0.016 * S, { face: '+x' }), matSteel));
    intakeBox.position.set(intakeX, L.wallBaseY + 0.56 * S, -0.82 * S);
    animGroup.add(intakeBox);

    const conduitPts = [
        [intakeX - 0.06 * S, L.wallBaseY + 0.82 * S, -0.82 * S],
        [intakeX + 0.04 * S, L.wallBaseY + 1.25 * S, -0.82 * S],
        [intakeX - 0.14 * S, L.wallBaseY + 1.52 * S, -0.82 * S]
    ];
    const conduitPipe = makeMesh('bunker_side_conduit', makeTaperedTube(conduitPts, 0.045 * S, 10, 8), matBrass);
    animGroup.add(conduitPipe);

    // Rear Armored Blast Door Vestibule (-Z) — rich back_34 focal point
    const zWallRear = L.wallD * 0.5 * (1 - (1 - L.wallTaper) * (0.15));
    const vestCenterZ = -(zWallRear + L.vestD * 0.5 - 0.14 * S);
    const vestibuleMesh = markNamedPart(makeMesh('bunker_rear_vestibule', makeRecessedPanel(L.vestW, L.vestH, L.vestD, 0.20 * S, 0.28 * S, 0.028 * S, { face: '-z' }), matConcreteTrim));
    vestibuleMesh.position.set(0, L.wallBaseY + L.vestH * 0.5, vestCenterZ);
    animGroup.add(vestibuleMesh);

    const doorBackZ = vestCenterZ - L.vestD * 0.5 + 0.28 * S;
    const blastDoor = markNamedPart(makeMesh('bunker_blast_door', bakeConvexEdgeHighlight(makeRoundedBox(L.vestW - 0.44 * S, L.vestH - 0.36 * S, 0.12 * S, 0.025 * S, 2, 2.5)), matSteel));
    blastDoor.position.set(0, L.wallBaseY + L.vestH * 0.5 - 0.02 * S, doorBackZ - 0.04 * S);
    animGroup.add(blastDoor);

    const wheelGeo = makeLatheProfile([
        [0, -0.025 * S], [0.16 * S, -0.025 * S], [0.18 * S, 0], [0.16 * S, 0.025 * S], [0, 0.025 * S]
    ], 12);
    const doorWheel = makeMesh('bunker_door_lock_wheel', wheelGeo, matBrass);
    doorWheel.rotation.x = Math.PI * 0.5;
    doorWheel.position.set(-0.22 * S, L.wallBaseY + L.vestH * 0.50, doorBackZ - 0.11 * S);
    animGroup.add(doorWheel);

    const hingeGeo = makeRoundedBox(0.10 * S, 0.18 * S, 0.08 * S, 0.02 * S, 1, 2.5);
    for (const [hi, hy] of [[1, L.wallBaseY + 0.44 * S], [2, L.wallBaseY + 1.24 * S]]) {
        const hinge = makeMesh(`bunker_door_hinge_${hi}`, hingeGeo, matBrass);
        hinge.position.set(L.vestW * 0.5 - 0.24 * S, hy, doorBackZ - 0.09 * S);
        animGroup.add(hinge);
    }
    hingeGeo.dispose();

    const rearStep = makeMesh('bunker_rear_step', makeRoundedBox(L.vestW + 0.18 * S, 0.14 * S, 0.42 * S, 0.03 * S, 1, 2.5), matConcrete);
    rearStep.position.set(0, L.plinthH + 0.05 * S, vestCenterZ - L.vestD * 0.5 - 0.16 * S);
    animGroup.add(rearStep);

    // Rear Bulkhead Lamp Cage & Emissive Core
    const lampZ = vestCenterZ - L.vestD * 0.5 - 0.04 * S;
    const lampY = L.wallBaseY + L.vestH - 0.14 * S;
    const lampCage = makeMesh('bunker_rear_lamp_cage', makeRoundedBox(0.28 * S, 0.16 * S, 0.14 * S, 0.03 * S, 1, 2.5), matSteel);
    lampCage.position.set(0, lampY, lampZ);
    const lampGlow = makeMesh('bunker_rear_lamp_glow', makeRoundedBox(0.18 * S, 0.09 * S, 0.06 * S, 0.02 * S, 1, 2.5), matGlow, false);
    lampGlow.position.set(0, lampY, lampZ - 0.055 * S);
    animGroup.add(lampCage, lampGlow);

    // Roof Top-Down Detail: Escape Hatch + Mushroom Exhaust Vent
    const crownTopY = L.roofTopY + L.crownH - 0.02 * S;
    const rHatch = 0.46 * S;
    const hatchGeo = makeLatheProfile([
        [0, 0], [rHatch + 0.06 * S, 0], [rHatch + 0.05 * S, 0.11 * S], [rHatch, 0.13 * S], [rHatch * 0.92, 0.17 * S], [0, 0.18 * S]
    ], 14);
    const roofHatch = markNamedPart(makeMesh('bunker_roof_hatch', hatchGeo, matSteel));
    roofHatch.position.set(0.65 * S, crownTopY - 0.02 * S, -0.35 * S);
    animGroup.add(roofHatch);

    const hatchWheel = makeMesh('bunker_hatch_wheel', wheelGeo, matBrass);
    hatchWheel.position.set(0.65 * S, crownTopY + 0.18 * S, -0.35 * S);
    animGroup.add(hatchWheel);
    wheelGeo.dispose();

    const rVent = 0.22 * S;
    const ventGeo = makeLatheProfile([
        [0, 0], [rVent * 0.72, 0], [rVent * 0.68, 0.26 * S], [rVent * 1.18, 0.28 * S], [rVent * 1.05, 0.36 * S], [0, 0.40 * S]
    ], 12);
    const roofVent = markNamedPart(makeMesh('bunker_roof_vent', ventGeo, matSteel));
    roofVent.position.set(-0.78 * S, crownTopY - 0.02 * S, -0.62 * S);
    animGroup.add(roofVent);

    // Ground scatter rocks & tufts (strictly clamped inside plinth footprint)
    const maxPropX = L.plinthW * 0.5 - 0.36 * S;
    const maxPropZ = L.plinthD * 0.5 - 0.36 * S;
    const rockGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.3, scaleY: 0.68, scaleZ: 1.05, seed: 17 });
    const bushGeo = makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 8, amp: 0.15, scaleX: 1.2, scaleY: 0.78, scaleZ: 1.15, seed: 31 });
    for (const [ri, rx, rz] of [
        [1, Math.min(L.wallW * 0.5 + 0.32 * S, maxPropX), Math.min(L.wallD * 0.36, maxPropZ)],
        [2, -Math.min(L.wallW * 0.5 + 0.30 * S, maxPropX), -Math.min(L.wallD * 0.32, maxPropZ)],
        [3, Math.min(L.wallW * 0.36, maxPropX), -Math.min(L.wallD * 0.5 + 0.30 * S, maxPropZ)]
    ]) {
        const rock = makeMesh(`bunker_scatter_rock_${ri}`, rockGeo, matConcreteTrim);
        rock.position.set(rx, L.plinthH + 0.09 * S, rz);
        rock.rotation.y = rand() * Math.PI;
        animGroup.add(rock);
    }
    for (const [bi, bx, bz] of [
        [1, -Math.min(L.wallW * 0.5 + 0.28 * S, maxPropX), Math.min(L.wallD * 0.28, maxPropZ)],
        [2, Math.min(L.wallW * 0.5 + 0.26 * S, maxPropX), -Math.min(L.wallD * 0.18, maxPropZ)]
    ]) {
        const bush = makeMesh(`bunker_scatter_tuft_${bi}`, bushGeo, matFoliage);
        bush.position.set(bx, L.plinthH + 0.14 * S, bz);
        animGroup.add(bush);
    }
    rockGeo.dispose();
    bushGeo.dispose();

    // Optional Structure Toggle: Front Sandbag Berm + Asymmetric Comms Mast + Roof Periscope Cupola + Field Supplies
    if (hasSandbagsAndComms) {
        const bagGeo = makeRoundedBox(0.56 * S, 0.22 * S, 0.32 * S, 0.08 * S, 2, 2.2);
        const bermZ = Math.min(L.padD * 0.5 + 0.14 * S, L.plinthD * 0.5 - 0.24 * S);
        const bagCountRow1 = 6;
        const bagSpan = Math.min(L.wallW * 0.82, L.plinthW - 0.85 * S);
        for (let i = 0; i < bagCountRow1; i++) {
            const u = (i / (bagCountRow1 - 1)) * 2 - 1;
            const bx = u * (bagSpan * 0.5);
            const bz = bermZ - u * u * 0.14 * S;
            const bag = makeMesh(`bunker_sandbag_low_${i + 1}`, bagGeo, matSandbag);
            bag.position.set(bx, L.plinthH + 0.09 * S, bz);
            bag.rotation.set((rand() - 0.5) * 0.06, -u * 0.22, (rand() - 0.5) * 0.06);
            animGroup.add(bag);
        }
        for (let i = 0; i < 4; i++) {
            const u = (i / 3) * 2 - 1;
            const bx = u * (bagSpan * 0.36);
            const bz = bermZ - u * u * 0.10 * S;
            const bag = makeMesh(`bunker_sandbag_top_${i + 1}`, bagGeo, matSandbag);
            bag.position.set(bx, L.plinthH + 0.27 * S, bz - 0.02 * S);
            bag.rotation.set((rand() - 0.5) * 0.06, -u * 0.18, (rand() - 0.5) * 0.06);
            animGroup.add(bag);
        }
        bagGeo.dispose();

        // Asymmetric Roof Armored Periscope Cupola (offset front-left)
        const cupX = -0.78 * S;
        const cupZ = 0.52 * S;
        const rCupola = 0.52 * S;
        const cupolaGeo = makeLatheProfile([
            [0, 0], [rCupola + 0.06 * S, 0], [rCupola + 0.04 * S, 0.10 * S],
            [rCupola, 0.14 * S], [rCupola * 0.92, 0.42 * S], [rCupola * 0.72, 0.54 * S], [0, 0.58 * S]
        ], 14);
        const cupolaMesh = markNamedPart(makeMesh('bunker_roof_cupola', cupolaGeo, matSteel));
        cupolaMesh.position.set(cupX, crownTopY - 0.03 * S, cupZ);
        animGroup.add(cupolaMesh);

        const cupolaVisor = makeMesh('bunker_cupola_visor', makeRoundedBox(0.46 * S, 0.13 * S, 0.14 * S, 0.03 * S, 1, 2.5), matBrass);
        cupolaVisor.position.set(cupX, crownTopY + 0.30 * S, cupZ + rCupola * 0.86);
        const cupolaGlass = makeMesh('bunker_cupola_glass', makeRoundedBox(0.36 * S, 0.08 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlass, false);
        cupolaGlass.position.set(cupX, crownTopY + 0.30 * S, cupZ + rCupola * 0.94);
        animGroup.add(cupolaVisor, cupolaGlass);

        // Asymmetric Rear-Right Armored Comms Mast & Warning Beacon
        const mastX = L.crownW * 0.38;
        const mastZ = -L.crownD * 0.34;
        const mastBase = makeMesh('bunker_comms_base', makeRoundedBox(0.36 * S, 0.24 * S, 0.36 * S, 0.04 * S, 1, 2.5), matSteel);
        mastBase.position.set(mastX, crownTopY + 0.10 * S, mastZ);
        animGroup.add(mastBase);

        const mastTopY = crownTopY + 1.92 * S;
        const mastShaft = markNamedPart(makeMesh('bunker_comms_mast', makeTaperedTube([
            [mastX, crownTopY + 0.14 * S, mastZ],
            [mastX, crownTopY + 1.05 * S, mastZ],
            [mastX, mastTopY, mastZ]
        ], [0.052 * S, 0.036 * S, 0.022 * S], 10, 8), matSteel));
        animGroup.add(mastShaft);

        makeStrutBetween('bunker_comms_brace', [mastX - 0.32 * S, crownTopY + 0.02 * S, mastZ + 0.12 * S], [mastX, crownTopY + 0.72 * S, mastZ], 0.024 * S, matSteel, { parent: animGroup, embed: 0.02 * S });

        const dishGeo = makeLatheProfile([
            [0, 0], [0.06 * S, 0], [0.22 * S, 0.10 * S], [0.24 * S, 0.13 * S], [0.18 * S, 0.13 * S], [0, 0.05 * S]
        ], 12);
        const commsDish = markNamedPart(makeMesh('bunker_comms_dish', dishGeo, matConcreteTrim));
        commsDish.position.set(mastX + 0.06 * S, crownTopY + 1.32 * S, mastZ + 0.08 * S);
        commsDish.rotation.set(Math.PI * 0.42, 0.25, 0);
        animGroup.add(commsDish);

        const rBeacon = 0.055 * S;
        const beaconMesh = makeMesh('bunker_comms_beacon', makeSmoothBlob(rBeacon, { wSeg: 8, hSeg: 6, amp: 0.02 }), matGlow, false);
        beaconMesh.position.set(mastX, mastTopY + rBeacon * 0.6, mastZ);
        animGroup.add(beaconMesh);

        // Rear-Left Tactical Ammo Crate & Jerrycan (clamped inside plinth)
        const crateX = -Math.min(L.wallW * 0.36, maxPropX - 0.10 * S);
        const crateZ = -Math.min(L.wallD * 0.5 + 0.28 * S, maxPropZ - 0.06 * S);
        const ammoCrate = markNamedPart(makeMesh('bunker_ammo_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.34 * S, 0.38 * S, 0.035 * S, 1, 2.5)), matSteel));
        ammoCrate.position.set(crateX, L.plinthH + 0.15 * S, crateZ);
        ammoCrate.rotation.y = 0.16;
        animGroup.add(ammoCrate);

        const jerrycan = makeMesh('bunker_fuel_can', makeRoundedBox(0.18 * S, 0.38 * S, 0.28 * S, 0.03 * S, 1, 2.5), matBrass);
        jerrycan.position.set(crateX - 0.46 * S, L.plinthH + 0.17 * S, crateZ + 0.04 * S);
        jerrycan.rotation.y = -0.24;
        animGroup.add(jerrycan);
    }

    // Standard Fortification Sockets (Building Bounded-Autonomy Protocol)
    addSocket('front_entry', animGroup, [0, L.plinthH, L.wallD * 0.5 + 0.58 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0.10 * S, crownTopY, 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [0, L.embY, embCenterZ + L.embD * 0.5 + 0.05 * S], [0, 0, 0], { accepts: ['weapon_ranged', 'vfx_muzzle'] });

    // Analytical Physics Colliders
    addAutoCollider([plinth, padMesh, casemateMesh, roofMesh], { name: 'col_bunker_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(vestibuleMesh, { name: 'col_bunker_vestibule', type: 'box', parentNode: animGroup, layer: 'architecture' });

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