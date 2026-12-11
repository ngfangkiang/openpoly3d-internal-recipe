// Asset: sandbag_bunker_corner | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m L-shaped defensive sandbag bunker corner with timber revetment, steel embrasure,
// optional overhead corrugated-iron canopy, barbed-wire entanglement, and tactical decals.

export const meta = {
    id: 'sandbag_bunker_corner',
    name: 'Sandbag Bunker Corner',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.0,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['modular_2m_snap', 'cover_fortification', 'pintle_weapon_mount'],
    sceneTags: ['sandbag', 'bunker', 'corner', 'fortification', 'military', 'barrier', 'modular', 'trench'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'olive_frontline',
            options: ['olive_frontline', 'desert_outpost', 'winter_bastion']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 1.35, min: 1.15, max: 1.65, step: 0.1 },
        bagCourses: { type: 'number', group: 'structure', default: 5, min: 4, max: 6, step: 1 },
        hasOverheadTimber: { type: 'boolean', group: 'structure', default: true },
        hasBarbedWire: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Frontline Covered Corner',
            values: {
                colorway: 'olive_frontline',
                accentColor: '',
                wallHeight: 1.35,
                bagCourses: 5,
                hasOverheadTimber: true,
                hasBarbedWire: true,
                nightMode: false
            }
        },
        compact_min: {
            label: 'Low Open Parapet',
            values: {
                colorway: 'olive_frontline',
                accentColor: '',
                wallHeight: 1.15,
                bagCourses: 4,
                hasOverheadTimber: false,
                hasBarbedWire: false,
                nightMode: false
            }
        },
        grand_max: {
            label: 'Tall Desert Strongpoint',
            values: {
                colorway: 'desert_outpost',
                accentColor: '',
                wallHeight: 1.65,
                bagCourses: 6,
                hasOverheadTimber: true,
                hasBarbedWire: true,
                nightMode: false
            }
        },
        night_or_state: {
            label: 'Night Watch Bunker',
            values: {
                colorway: 'olive_frontline',
                accentColor: '#FF9E2C',
                wallHeight: 1.45,
                bagCourses: 5,
                hasOverheadTimber: true,
                hasBarbedWire: false,
                nightMode: true
            }
        },
        alt_silhouette: {
            label: 'Winter Wire Bastion',
            values: {
                colorway: 'winter_bastion',
                accentColor: '#00E5FF',
                wallHeight: 1.25,
                bagCourses: 4,
                hasOverheadTimber: false,
                hasBarbedWire: true,
                nightMode: false
            }
        }
    },
    relatedAssets: [
        'sandbag_straight_wall',
        'barbed_wire_barricade_2m',
        'trench_watch_gate_2m',
        'military_ammo_crate_stack'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_frontline', 'desert_outpost', 'winter_bastion'], 'olive_frontline');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.15, 1.65, 1.35);
    const bagCourses = clampInt(options.bagCourses, 4, 6, 5);
    const hasOverheadTimber = options.hasOverheadTimber !== undefined ? Boolean(options.hasOverheadTimber) : true;
    const hasBarbedWire = options.hasBarbedWire !== undefined ? Boolean(options.hasBarbedWire) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({
        colorway, accentColor, wallHeight, bagCourses,
        hasOverheadTimber, hasBarbedWire, nightMode
    });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        olive_frontline: {
            bagA: '#B8A074',
            bagB: '#9E8961',
            concrete: '#6F757C',
            wood: '#7A5434',
            woodDark: '#573A22',
            crate: '#465B43',
            iron: '#363D45',
            corrugated: '#5A636E',
            brass: '#C99A48',
            glow: '#FF9E2C'
        },
        desert_outpost: {
            bagA: '#D9BC8A',
            bagB: '#C3A371',
            concrete: '#9C8D79',
            wood: '#8D643E',
            woodDark: '#664628',
            crate: '#8A7957',
            iron: '#454340',
            corrugated: '#7C7266',
            brass: '#D4A24C',
            glow: '#FF9E2C'
        },
        winter_bastion: {
            bagA: '#C7CCD2',
            bagB: '#AEB5BE',
            concrete: '#77818D',
            wood: '#695546',
            woodDark: '#48392E',
            crate: '#4D5C66',
            iron: '#2E353E',
            corrugated: '#687584',
            brass: '#B89B5E',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_frontline;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.14;
    const stackH = wallHeight - plinthH;
    const courseH = stackH / bagCourses;

    const L = strictLayout({
        wallW: 2.0,
        baseD: 1.84,
        plinthH,
        wallH: wallHeight,
        stackH,
        courseH,
        bagCourses,
        bagD: 0.34,
        frontWallZ: 0.48,
        sideWallX: 0.62,
        roofY: wallHeight + 0.44,
        rPost: 0.052,
        rPintle: 0.036,
        rWire: 0.011,
        rLantern: 0.056,
        embrasureMinX: -0.22,
        embrasureMaxX: 0.28,
        smoothness: Math.min(2.55, Math.max(2.2, roleProfile.smoothness || 2.35))
    });

    const aoRange = [0, hasOverheadTimber ? L.roofY + 0.2 : L.wallH];

    const matConcrete = makeMat('mat_bunker_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle', aoYRange: aoRange
    });
    const matBagA = makeMat('mat_sandbag_primary', 'cloth_accent', {
        color: pal.bagA, roughness: 0.86, metalness: 0.01,
        microTexture: true, microKind: 'cloth_fold', weathering: 'subtle', aoYRange: aoRange
    });
    const matBagB = makeMat('mat_sandbag_alt', 'cloth_accent', {
        color: pal.bagB, roughness: 0.89, metalness: 0.01,
        microTexture: true, microKind: 'woven_basket', weathering: 'subtle', aoYRange: aoRange
    });
    const matWood = makeMat('mat_revetment_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood', weathering: 'subtle', aoYRange: aoRange
    });
    const matWoodDark = makeMat('mat_timber_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: aoRange
    });
    const matCrate = makeMat('mat_ammo_crate', 'primary_surface', {
        color: pal.crate, roughness: 0.62, metalness: 0.06,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matIron = makeMat('mat_bunker_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matCorrugated = makeMat('mat_roof_iron', 'metal_hardware', {
        color: pal.corrugated, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.82,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_hardware_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });

    const decalSectorMat = makeCanvasDecal('decal_sector_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B3138';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#D4A24C';
        for (let i = -2; i < 10; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 64, h);
            ctx.lineTo(i * 64 + 28, h);
            ctx.lineTo(i * 64 + 48, h - 34);
            ctx.lineTo(i * 64 + 20, h - 34);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2EFE6';
        ctx.font = 'bold 74px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04', w * 0.5, h * 0.38, w - 52);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('DEFENSE POST', w * 0.5, h * 0.68, w - 60);
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.15 });

    const decalAmmoMat = makeCanvasDecal('decal_ammo_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E6C875';
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#E6C875';
        ctx.font = 'bold 48px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('7.62 MM', w * 0.5, h * 0.42, w - 40);
        ctx.font = 'bold 26px monospace';
        ctx.fillText('LOT 04-B', w * 0.5, h * 0.74, w - 40);
    }, { width: 256, height: 128, roughness: 0.64, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_frontline;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bunker_concrete) matByName.mat_bunker_concrete.color.set(p.concrete);
        if (matByName.mat_sandbag_primary) matByName.mat_sandbag_primary.color.set(p.bagA);
        if (matByName.mat_sandbag_alt) matByName.mat_sandbag_alt.color.set(p.bagB);
        if (matByName.mat_revetment_wood) matByName.mat_revetment_wood.color.set(p.wood);
        if (matByName.mat_timber_dark) matByName.mat_timber_dark.color.set(p.woodDark);
        if (matByName.mat_ammo_crate) matByName.mat_ammo_crate.color.set(p.crate);
        if (matByName.mat_bunker_iron) matByName.mat_bunker_iron.color.set(p.iron);
        if (matByName.mat_roof_iron) matByName.mat_roof_iron.color.set(p.corrugated);
        if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.28);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.75);
        }
    });

    // 1. Foundation Concrete Plinth (exact 2.000m width with flat X mating faces)
    const plinth = markNamedPart(makeMesh(
        'bunker_base_slab',
        makeRoundedBox(L.wallW, L.plinthH, L.baseD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matConcrete
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    // Recessed concrete drainage curb on the outer front berm
    const outerCurb = makeMesh(
        'bunker_front_curb',
        makeRoundedBox(1.98, 0.06, 0.16, 0.012, 1, 2.5),
        matConcrete
    );
    outerCurb.position.set(0, L.plinthH + 0.018, 0.82);
    animGroup.add(outerCurb);

    // 2. Interior Trench Timber Duckboard Deck (back-left tactical floor)
    const stringerGeo = makeRoundedBox(1.22, 0.036, 0.072, 0.008, 1, 2.6);
    for (const [si, sz] of [[1, -0.64], [2, -0.02]]) {
        const stringer = makeMesh(`duckboard_stringer_${si}`, stringerGeo, matWoodDark);
        stringer.position.set(-0.26, L.plinthH + 0.008, sz);
        animGroup.add(stringer);
    }
    stringerGeo.dispose();

    const plankGeo = makeRoundedBox(0.16, 0.028, 0.96, 0.006, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const plank = makeMesh(`duckboard_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark);
        plank.position.set(-0.76 + i * 0.195, L.plinthH + 0.034, -0.33);
        plank.rotation.y = (rand() - 0.5) * 0.02;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    // Interior wooden firing step tucked against the corner parapet
    const firingStep = markNamedPart(makeMesh(
        'bunker_firing_step',
        makeRoundedBox(0.92, 0.18, 0.34, 0.014, 2, 2.4),
        matWood
    ));
    firingStep.position.set(0.02, L.plinthH + 0.08, 0.08);
    animGroup.add(firingStep);

    // 3. Stacked Sculpted Sandbag Courses (L-shaped Front + Right Return Wall)
    const bagOverlap = 0.022;
    const bagHActual = L.courseH + bagOverlap;
    const bagFrontGeo = makeRoundedBox(0.46, bagHActual, L.bagD, 0.068, { segments: 2, smoothness: L.smoothness, taper: 0.91 });
    const bagShortGeo = makeRoundedBox(0.36, bagHActual, L.bagD, 0.064, { segments: 2, smoothness: L.smoothness, taper: 0.91 });
    const bagSideGeo = makeRoundedBox(L.bagD, bagHActual, 0.44, 0.068, { segments: 2, smoothness: L.smoothness, taper: 0.91 });

    let bagIdx = 0;
    for (let c = 0; c < L.bagCourses; c++) {
        const cy = L.plinthH - 0.012 + (c + 0.5) * L.courseH;
        const isOdd = c % 2 === 1;
        const isTopCourse = c === L.bagCourses - 1;

        // Front wall sandbags (running along X from -0.96 to +0.76, strictly inside |x| <= 0.985)
        const frontXs = isOdd ? [-0.76, -0.32, 0.12, 0.56] : [-0.78, -0.36, 0.06, 0.50];
        for (let i = 0; i < frontXs.length; i++) {
            const bx = frontXs[i];
            if (isTopCourse && bx > L.embrasureMinX - 0.06 && bx < L.embrasureMaxX + 0.06) continue;
            bagIdx++;
            const useShort = (isOdd && i === 0) || (!isOdd && i === frontXs.length - 1);
            const bagMat = (c + i) % 2 === 0 ? matBagA : matBagB;
            const bag = makeMesh(`sandbag_front_${bagIdx}`, useShort ? bagShortGeo : bagFrontGeo, bagMat);
            const clampedX = Math.max(-0.78, Math.min(0.72, bx));
            bag.position.set(
                clampedX + (rand() - 0.5) * 0.012,
                cy,
                L.frontWallZ + (rand() - 0.5) * 0.016
            );
            bag.rotation.set(
                (rand() - 0.5) * 0.04,
                (rand() - 0.5) * 0.055,
                (rand() - 0.5) * 0.035
            );
            animGroup.add(bag);
        }

        // Right return wall sandbags (running along Z from +0.26 back to -0.68 at x = L.sideWallX)
        const sideZs = isOdd ? [0.16, -0.26, -0.64] : [0.22, -0.20, -0.60];
        for (let j = 0; j < sideZs.length; j++) {
            bagIdx++;
            const bz = sideZs[j];
            const bagMat = (c + j + 1) % 2 === 0 ? matBagA : matBagB;
            const bag = makeMesh(`sandbag_side_${bagIdx}`, bagSideGeo, bagMat);
            bag.position.set(
                L.sideWallX + (rand() - 0.5) * 0.016,
                cy,
                bz + (rand() - 0.5) * 0.012
            );
            bag.rotation.set(
                (rand() - 0.5) * 0.035,
                (rand() - 0.5) * 0.055,
                (rand() - 0.5) * 0.04
            );
            animGroup.add(bag);
        }
    }
    bagFrontGeo.dispose();
    bagShortGeo.dispose();
    bagSideGeo.dispose();

    // 4. Steel Firing Embrasure Frame & Pintle Mount on Top Front Course
    const embW = L.embrasureMaxX - L.embrasureMinX;
    const embCx = (L.embrasureMinX + L.embrasureMaxX) * 0.5;
    const embBaseY = L.plinthH + (L.bagCourses - 1) * L.courseH;

    const embSill = markNamedPart(makeMesh(
        'embrasure_steel_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(embW + 0.14, 0.046, L.bagD + 0.06, 0.008, 1, 2.6)),
        matIron
    ));
    embSill.position.set(embCx, embBaseY + 0.012, L.frontWallZ);
    animGroup.add(embSill);

    const embCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, L.courseH + 0.05, L.bagD + 0.04, 0.008, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`embrasure_cheek_${tag}`, embCheekGeo, matIron);
        cheek.position.set(embCx + sgn * (embW * 0.5 + 0.022), embBaseY + L.courseH * 0.5 + 0.02, L.frontWallZ);
        animGroup.add(cheek);
    }
    embCheekGeo.dispose();

    const embLintel = markNamedPart(makeMesh(
        'embrasure_steel_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(embW + 0.18, 0.058, L.bagD + 0.08, 0.010, 1, 2.6)),
        matIron
    ));
    embLintel.position.set(embCx, L.wallH + 0.018, L.frontWallZ);
    animGroup.add(embLintel);

    // Watertight steel pintle socket collar mounted on the embrasure sill
    const pintleGeo = makeLatheProfile([
        [0, 0],
        [L.rPintle * 1.45, 0],
        [L.rPintle * 1.45, 0.022],
        [L.rPintle, 0.028],
        [L.rPintle, 0.095],
        [L.rPintle * 1.18, 0.105],
        [0, 0.105]
    ], 12);
    const pintleCollar = markNamedPart(makeMesh('embrasure_pintle_collar', pintleGeo, matIron));
    pintleCollar.position.set(embCx, embBaseY + 0.032, L.frontWallZ + 0.02);
    animGroup.add(pintleCollar);
    pintleGeo.dispose();

    // Chunky brass bolts on embrasure lintel
    const boltGeo = makeRoundedBox(0.026, 0.026, 0.018, 0.005, 1, 2.4);
    for (const bx of [embCx - embW * 0.45, embCx + embW * 0.45]) {
        const bolt = makeMesh(`embrasure_bolt_${bx < 0 ? 'l' : 'r'}`, boltGeo, matBrass);
        bolt.position.set(bx, L.wallH + 0.018, L.frontWallZ + L.bagD * 0.5 + 0.044);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 5. Interior Timber Revetment Posts & Retaining Planks
    const postH = hasOverheadTimber ? L.roofY - L.plinthH + 0.04 : L.wallH - L.plinthH + 0.14;
    const postGeo = makeRoundedBox(L.rPost * 2, postH, L.rPost * 2, 0.012, 1, 2.5);
    const bandGeo = makeRoundedBox(L.rPost * 2.22, 0.042, L.rPost * 2.22, 0.006, 1, 2.6);
    const postCoords = [
        [-0.86, 0.28],
        [-0.24, 0.28],
        [0.42, 0.28],
        [0.42, -0.22],
        [0.42, -0.74]
    ];
    for (let i = 0; i < postCoords.length; i++) {
        const [px, pz] = postCoords[i];
        const post = markNamedPart(makeMesh(`revetment_post_${i + 1}`, postGeo, matWoodDark));
        post.position.set(px, L.plinthH - 0.015 + postH * 0.5, pz);
        animGroup.add(post);

        const band = makeMesh(`revetment_band_${i + 1}`, bandGeo, matIron);
        band.position.set(px, L.wallH - 0.16, pz);
        animGroup.add(band);
    }
    postGeo.dispose();
    bandGeo.dispose();

    // Horizontal interior retaining planks bracing the sandbag walls
    const frontRetainGeo = makeRoundedBox(1.24, 0.12, 0.032, 0.006, 1, 2.5);
    const sideRetainGeo = makeRoundedBox(0.032, 0.12, 0.98, 0.006, 1, 2.5);
    for (let r = 0; r < 3; r++) {
        const ry = L.plinthH + 0.20 + r * (L.stackH * 0.30);
        const fPlank = makeMesh(`revetment_front_plank_${r + 1}`, frontRetainGeo, matWood);
        fPlank.position.set(-0.22, ry, 0.32);
        animGroup.add(fPlank);

        const sPlank = makeMesh(`revetment_side_plank_${r + 1}`, sideRetainGeo, matWood);
        sPlank.position.set(0.45, ry, -0.22);
        animGroup.add(sPlank);
    }
    frontRetainGeo.dispose();
    sideRetainGeo.dispose();

    // Tactical sector stencil plate mounted on the outer corner steel plate
    const signBack = makeMesh(
        'sector_sign_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.18, 0.022, 0.005, 1, 2.6)),
        matIron
    );
    signBack.position.set(L.sideWallX + L.bagD * 0.5 + 0.018, L.plinthH + L.stackH * 0.54, 0.04);
    signBack.rotation.y = Math.PI * 0.5;
    animGroup.add(signBack);
    mountSurfaceDecal('decal_sector_sign', signBack, decalSectorMat, [0.33, 0.16], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // 6. Interior Stenciled Military Ammo Crate (asymmetric hero focal prop)
    const crateBody = markNamedPart(makeMesh(
        'ammo_crate_body',
        makeRoundedBox(0.46, 0.24, 0.28, 0.012, 2, 2.5),
        matCrate
    ));
    crateBody.position.set(-0.56, L.plinthH + 0.155, -0.46);
    crateBody.rotation.y = 0.22;
    animGroup.add(crateBody);

    const crateLid = makeMesh(
        'ammo_crate_lid',
        makeRoundedBox(0.48, 0.048, 0.30, 0.010, 2, 2.5),
        matCrate
    );
    crateLid.position.set(0, 0.132, 0);
    crateBody.add(crateLid);

    const latchGeo = makeRoundedBox(0.038, 0.056, 0.022, 0.004, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const latch = makeMesh(`ammo_crate_latch_${sgn > 0 ? 'l' : 'r'}`, latchGeo, matBrass);
        latch.position.set(sgn * 0.14, 0.092, 0.146);
        crateBody.add(latch);
    }
    latchGeo.dispose();

    mountSurfaceDecal('decal_ammo_stencil', crateBody, decalAmmoMat, [0.34, 0.15], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // 7. Optional Overhead Timber & Corrugated-Iron Bunker Roof Canopy
    if (hasOverheadTimber) {
        const rearPostH = L.roofY - L.plinthH - 0.04;
        const rearPost = markNamedPart(makeMesh(
            'roof_rear_post',
            makeRoundedBox(L.rPost * 2.1, rearPostH, L.rPost * 2.1, 0.012, 1, 2.5),
            matWoodDark
        ));
        rearPost.position.set(-0.86, L.plinthH - 0.015 + rearPostH * 0.5, -0.74);
        animGroup.add(rearPost);

        // Diagonal knee brace on rear post
        makeStrutBetween(
            'roof_knee_brace',
            [-0.86, L.roofY - 0.38, -0.74],
            [-0.52, L.roofY - 0.04, -0.74],
            0.032,
            matWoodDark,
            { embed: 0.02, parent: animGroup }
        );

        // Overhead primary timber roof beams (strictly inside |x| <= 0.94)
        const beamGeo = makeRoundedBox(1.78, 0.088, 0.092, 0.014, 1, 2.5);
        for (let b = 0; b < 3; b++) {
            const bz = 0.44 - b * 0.56;
            const beam = markNamedPart(makeMesh(`roof_rafter_${b + 1}`, beamGeo, matWoodDark));
            beam.position.set(-0.04, L.roofY - b * 0.028, bz);
            animGroup.add(beam);
        }
        beamGeo.dispose();

        // Corrugated iron roof deck + raised standing ribs
        const roofGroup = new THREE.Group();
        roofGroup.name = 'bunker_roof_canopy';
        roofGroup.position.set(-0.04, L.roofY + 0.055, -0.10);
        roofGroup.rotation.x = -0.048;
        animGroup.add(roofGroup);

        const roofDeck = markNamedPart(makeMesh(
            'roof_iron_sheet',
            makeRoundedBox(1.76, 0.028, 1.38, 0.008, 1, 2.6),
            matCorrugated
        ));
        roofGroup.add(roofDeck);

        const ribGeo = makeRoundedBox(0.036, 0.026, 1.36, 0.006, 1, 2.4);
        for (let ri = 0; ri < 7; ri++) {
            const rib = makeMesh(`roof_corrugation_rib_${ri + 1}`, ribGeo, matCorrugated);
            rib.position.set(-0.75 + ri * 0.25, 0.022, 0);
            roofGroup.add(rib);
        }
        ribGeo.dispose();

        // Ballast sandbags weighting down the corrugated roof
        const ballastGeo = makeRoundedBox(0.42, 0.14, 0.28, 0.052, { segments: 2, smoothness: L.smoothness, taper: 0.9 });
        const ballastCoords = [[-0.54, 0.34], [0.06, 0.38], [0.58, 0.22], [0.54, -0.32], [-0.48, -0.36]];
        for (let bi = 0; bi < ballastCoords.length; bi++) {
            const bBag = makeMesh(`roof_ballast_bag_${bi + 1}`, ballastGeo, bi % 2 === 0 ? matBagA : matBagB);
            bBag.position.set(ballastCoords[bi][0], 0.088, ballastCoords[bi][1]);
            bBag.rotation.y = (rand() - 0.5) * 0.18;
            roofGroup.add(bBag);
        }
        ballastGeo.dispose();

        // Hanging interior bulkhead field lantern under the front rafter
        const lanternMount = markNamedPart(makeMesh(
            'bunker_lantern_housing',
            makeRecessedPanel(0.14, 0.18, 0.11, 0.022, 0.04, 0.008),
            matIron
        ));
        lanternMount.position.set(-0.34, L.roofY - 0.14, 0.22);
        animGroup.add(lanternMount);

        const lensGeo = makeLatheProfile([
            [0, -0.052],
            [L.rLantern * 0.82, -0.052],
            [L.rLantern, -0.02],
            [L.rLantern, 0.02],
            [L.rLantern * 0.82, 0.052],
            [0, 0.052]
        ], 12);
        const lanternLens = markNamedPart(makeMesh('bunker_lantern_lens', lensGeo, matGlow, false));
        lanternLens.position.set(-0.34, L.roofY - 0.14, 0.18);
        animGroup.add(lanternLens);
        lensGeo.dispose();
    } else {
        // Open-parapet compact field beacon lamp mounted on the interior corner post
        const postLampCap = markNamedPart(makeMesh(
            'post_lantern_cap',
            makeRoundedBox(0.11, 0.04, 0.11, 0.008, 1, 2.5),
            matIron
        ));
        postLampCap.position.set(0.42, L.wallH + 0.18, 0.28);
        animGroup.add(postLampCap);

        const postLampLens = markNamedPart(makeMesh(
            'post_lantern_lens',
            makeRoundedBox(0.082, 0.095, 0.082, 0.016, 2, 2.4),
            matGlow,
            false
        ));
        postLampLens.position.set(0.42, L.wallH + 0.125, 0.28);
        animGroup.add(postLampLens);
    }

    // 8. Optional Front Barbed-Wire Entanglement & Angled Timber X-Stakes
    if (hasBarbedWire) {
        const stakeXs = [-0.74, -0.10, 0.56];
        for (let si = 0; si < stakeXs.length; si++) {
            const sx = stakeXs[si];
            makeStrutBetween(
                `wire_stake_a_${si + 1}`,
                [sx - 0.10, L.plinthH - 0.01, 0.72],
                [sx + 0.12, L.plinthH + 0.44, 0.88],
                0.024,
                matWoodDark,
                { embed: 0.015, parent: animGroup }
            );
            makeStrutBetween(
                `wire_stake_b_${si + 1}`,
                [sx + 0.10, L.plinthH - 0.01, 0.72],
                [sx - 0.12, L.plinthH + 0.44, 0.88],
                0.024,
                matWoodDark,
                { embed: 0.015, parent: animGroup }
            );
        }

        const coilPts = [];
        const coilSteps = 44;
        const turns = 5.5;
        const rCoil = 0.145;
        for (let i = 0; i <= coilSteps; i++) {
            const t = i / coilSteps;
            const ang = t * Math.PI * 2 * turns;
            const cx = -0.80 + t * 1.44;
            const cy = L.plinthH + 0.24 + Math.sin(ang) * rCoil;
            const cz = 0.80 + Math.cos(ang) * (rCoil * 0.55);
            coilPts.push([cx, cy, cz]);
        }
        const coilGeo = makeTaperedTube(coilPts, L.rWire, 48, 6, { profile: 'round', capEnds: true });
        const wireCoil = markNamedPart(makeMesh('barbed_wire_coil', coilGeo, matIron));
        animGroup.add(wireCoil);
        coilGeo.dispose();
    }

    // 9. Modular 2m Snap Sockets & Gameplay Sockets
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('pintle_mount', animGroup, [embCx, embBaseY + 0.137, L.frontWallZ + 0.02], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    addSocket('prop_slot', animGroup, [-0.56, L.plinthH + 0.312, -0.46], [0, 0.22, 0], {
        accepts: ['prop_small', 'pickup']
    });

    // 10. Analytical Colliders (Plinth + Front Wall + Side Return Wall — leaves interior trench walkable)
    addCollider({
        name: 'col_bunker_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0],
        halfExtents: [1.0, L.plinthH * 0.5, L.baseD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_front_parapet',
        type: 'box',
        parentNode: animGroup,
        center: [-0.04, L.plinthH + L.stackH * 0.5, L.frontWallZ],
        halfExtents: [0.94, L.stackH * 0.5, L.bagD * 0.55],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_side_parapet',
        type: 'box',
        parentNode: animGroup,
        center: [L.sideWallX, L.plinthH + L.stackH * 0.5, -0.22],
        halfExtents: [L.bagD * 0.55, L.stackH * 0.5, 0.62],
        layer: 'architecture'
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