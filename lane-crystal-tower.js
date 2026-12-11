// Asset: lane_crystal_tower | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'lane_crystal_tower',
    name: 'Lane Crystal Tower',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotating_crystal_core', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['tower', 'crystal', 'defense', 'turret', 'moba', 'lane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'azure_bastion', options: ['azure_bastion', 'crimson_spire', 'emerald_sanctum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 6.5, min: 5.2, max: 7.8, step: 0.65 },
        hasShieldPylons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Azure Bastion', values: { colorway: 'azure_bastion', accentColor: '', towerHeight: 6.5, hasShieldPylons: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outer Lane Spire', values: { colorway: 'azure_bastion', accentColor: '', towerHeight: 5.2, hasShieldPylons: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Citadel Tower', values: { colorway: 'crimson_spire', accentColor: '', towerHeight: 7.8, hasShieldPylons: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Night', values: { colorway: 'emerald_sanctum', accentColor: '#00E5FF', towerHeight: 6.5, hasShieldPylons: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Crimson Obelisk', values: { colorway: 'crimson_spire', accentColor: '#FF3B6B', towerHeight: 7.15, hasShieldPylons: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arcane_nexus_obelisk', 'lane_minion_barrack', 'rune_barrier_wall', 'crystal_bolt_projectile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['azure_bastion', 'crimson_spire', 'emerald_sanctum'], 'azure_bastion');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 5.2, 7.8, 6.5);
    const hasShieldPylons = options.hasShieldPylons !== undefined ? Boolean(options.hasShieldPylons) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasShieldPylons, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        azure_bastion: {
            stone: '#7B8494',
            trimStone: '#4B5362',
            brass: '#D4A24C',
            iron: '#363C46',
            cloth: '#2F6FD6',
            crystal: '#00E5FF',
            glass: '#8FD3F4',
            ember: '#FF9E2C'
        },
        crimson_spire: {
            stone: '#7E7680',
            trimStone: '#4B424A',
            brass: '#D8A852',
            iron: '#38323A',
            cloth: '#C93B4B',
            crystal: '#FF3B6B',
            glass: '#FFA8C0',
            ember: '#FF9E2C'
        },
        emerald_sanctum: {
            stone: '#72827A',
            trimStone: '#425049',
            brass: '#CFA654',
            iron: '#323C38',
            cloth: '#3B8C5A',
            crystal: '#34F5A5',
            glass: '#A4F5D4',
            ember: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.azure_bastion;
    const coreHex = resolveHex(accentColor, pal.crystal);

    const totalH = towerHeight * S;
    const plinthH = 0.56 * S;
    const collarH = 0.28 * S;
    const deckH = 0.44 * S;
    const crystalZoneH = Math.max(1.85 * S, totalH * 0.30);
    const shaftH = Math.max(2.1 * S, totalH - plinthH - collarH - deckH - crystalZoneH);

    const L = strictLayout({
        S,
        totalH,
        plinthH,
        collarH,
        rPlinthBot: 2.05 * S,
        rPlinthTop: 1.88 * S,
        rCollarBot: 1.66 * S,
        rCollarTop: 1.54 * S,
        shaftW: 2.15 * S,
        shaftD: 2.15 * S,
        shaftH,
        shaftTaper: 0.86,
        shaftBaseY: plinthH + collarH - 0.04 * S,
        deckH,
        rDeckBot: 1.18 * S,
        rDeckTop: 1.56 * S,
        deckBaseY: plinthH + collarH - 0.04 * S + shaftH - 0.05 * S,
        yawPivotY: plinthH + collarH - 0.04 * S + shaftH - 0.05 * S + deckH + 0.08 * S,
        rSlew: 0.96 * S,
        coreLocalY: 0.96 * S,
        crystalH: Math.min(1.42 * S, crystalZoneH * 0.68),
        rCrystal: 0.42 * S,
        rRingOuter: 0.92 * S,
        rRingInner: 0.66 * S,
        emitterOffsetZ: 0.84 * S,
        recoilStroke: 0.14 * S
    });

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrimStone = makeMat('mat_tower_trim_stone', 'secondary_trim', {
        color: pal.trimStone,
        roughness: 0.82,
        metalness: 0.04,
        microKind: 'stone'
    });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.84
    });
    const matCloth = makeMat('mat_tower_banner', 'cloth_accent', {
        color: pal.cloth,
        roughness: 0.72,
        metalness: 0.02,
        microKind: 'cloth_fold',
        side: THREE.DoubleSide
    });
    const matCrystal = makeMat('mat_tower_crystal', 'emissive_core', {
        color: coreHex,
        roughness: 0.12,
        metalness: 0.18,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.55 : 0.48,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.48,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matCrystalGlass = makeMat('mat_tower_crystal_halo', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matEmber = makeMat('mat_tower_ember', 'emissive_core', {
        color: pal.ember,
        roughness: 0.20,
        metalness: 0.04,
        emissive: pal.ember,
        emissiveIntensity: nightMode ? 1.4 : 0.35,
        dayEmissive: pal.ember,
        dayEmissiveIntensity: 0.35,
        nightEmissive: pal.ember,
        nightEmissiveIntensity: 1.4
    });

    registerMaterialEffect(matCrystal, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.azure_bastion;
        const cHex = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_trim_stone) matByName.mat_tower_trim_stone.color.set(p.trimStone);
        if (matByName.mat_tower_brass) matByName.mat_tower_brass.color.set(p.brass);
        if (matByName.mat_tower_iron) matByName.mat_tower_iron.color.set(p.iron);
        if (matByName.mat_tower_banner) matByName.mat_tower_banner.color.set(p.cloth);
        if (matByName.mat_tower_crystal_halo) matByName.mat_tower_crystal_halo.color.set(p.glass);
        if (matByName.mat_tower_crystal) {
            matByName.mat_tower_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_tower_crystal, cHex, 0.48);
            setNightEmissive(matByName.mat_tower_crystal, cHex, 1.55);
        }
        if (matByName.mat_tower_ember) {
            matByName.mat_tower_ember.color.set(p.ember);
            setDayEmissive(matByName.mat_tower_ember, p.ember, 0.35);
            setNightEmissive(matByName.mat_tower_ember, p.ember, 1.4);
        }
    });

    // ---- 1. Stepped Octagonal Plinth & Buttresses ----
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot, L.plinthH * 0.55],
        [L.rPlinthTop, L.plinthH * 0.88],
        [L.rPlinthTop - 0.06 * S, L.plinthH],
        [0, L.plinthH]
    ], 8, null, 35);
    const plinthMesh = markNamedPart(makeMesh('tower_plinth_base', plinthGeo, matStone));
    plinthMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthMesh);

    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rCollarBot, 0],
        [L.rCollarBot, L.collarH * 0.6],
        [L.rCollarTop, L.collarH],
        [0, L.collarH]
    ], 8, null, 35);
    const collarMesh = markNamedPart(makeMesh('tower_plinth_collar', collarGeo, matTrimStone));
    collarMesh.position.set(0, L.plinthH - 0.02 * S, 0);
    collarMesh.rotation.y = Math.PI / 8;
    animGroup.add(collarMesh);

    const plinthColliders = [plinthMesh, collarMesh];

    const buttressH = L.shaftH * 0.54;
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, buttressH, 0.68 * S, 0.05 * S, 2, 2.45, 0.78));
    const buttressCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.12 * S, 0.62 * S, 0.03 * S, 2, 2.5));
    const buttressDist = L.shaftW * 0.56;
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const bx = Math.sin(ang) * buttressDist;
        const bz = Math.cos(ang) * buttressDist;
        const bMesh = makeMesh(`tower_buttress_${i + 1}`, buttressGeo, matTrimStone);
        bMesh.position.set(bx, L.shaftBaseY + buttressH * 0.46, bz);
        bMesh.rotation.y = ang;
        const capMesh = makeMesh(`tower_buttress_cap_${i + 1}`, buttressCapGeo, matBrass);
        capMesh.position.set(bx * 0.96, L.shaftBaseY + buttressH * 0.95, bz * 0.96);
        capMesh.rotation.y = ang;
        animGroup.add(bMesh, capMesh);
        plinthColliders.push(bMesh);
    }
    buttressGeo.dispose();
    buttressCapGeo.dispose();

    const curbGeo = makeRoundedBox(0.68 * S, 0.16 * S, 0.24 * S, 0.03 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const rCurb = L.rPlinthTop * 0.80;
        const curb = makeMesh(`plinth_curb_${i + 1}`, curbGeo, matTrimStone);
        curb.position.set(Math.sin(ang) * rCurb, L.plinthH + 0.06 * S, Math.cos(ang) * rCurb);
        curb.rotation.y = ang;
        animGroup.add(curb);
    }
    curbGeo.dispose();

    // ---- 2. Tapered Armored Tower Shaft & Relief Details ----
    const shaftGeo = makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.14 * S, 2, 2.45, L.shaftTaper);
    const shaftMesh = markNamedPart(makeMesh('tower_main_shaft', shaftGeo, matStone));
    shaftMesh.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const midFrac = 0.56;
    const midScale = 1 - (1 - L.shaftTaper) * midFrac;
    const beltCourse = makeMesh(
        'tower_belt_course',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * midScale + 0.16 * S, 0.20 * S, L.shaftD * midScale + 0.16 * S, 0.04 * S, 2, 2.5)),
        matTrimStone
    );
    beltCourse.position.set(0, L.shaftBaseY + L.shaftH * midFrac, 0);
    animGroup.add(beltCourse);

    const brassBand = makeMesh(
        'tower_upper_brass_band',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * L.shaftTaper + 0.12 * S, 0.12 * S, L.shaftD * L.shaftTaper + 0.12 * S, 0.03 * S, 2, 2.5)),
        matBrass
    );
    brassBand.position.set(0, L.deckBaseY - 0.10 * S, 0);
    animGroup.add(brassBand);

    // Front (+Z) Recessed Arcane Portal Hatch (strictly proud of tapered shaft wall)
    const hatchH = 1.24 * S;
    const hatchW = 0.96 * S;
    const hatchD = 0.22 * S;
    const hatchRecess = 0.12 * S;
    const hatchBotY = L.shaftBaseY + 0.12 * S;
    const hatchCenterY = hatchBotY + hatchH * 0.5;
    const zWallAtHatchBot = L.shaftD * 0.5 * (1 - (1 - L.shaftTaper) * ((hatchBotY - L.shaftBaseY) / L.shaftH));
    const hatchCenterZ = zWallAtHatchBot + hatchRecess + 0.02 * S;
    const frontPortal = markNamedPart(makeMesh(
        'tower_front_portal',
        makeRecessedPanel(hatchW, hatchH, hatchD, 0.11 * S, hatchRecess, 0.02 * S),
        matTrimStone
    ));
    frontPortal.position.set(0, hatchCenterY, hatchCenterZ);
    animGroup.add(frontPortal);

    const portalArch = makeMesh(
        'tower_portal_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(hatchW + 0.16 * S, 0.16 * S, hatchD + 0.06 * S, 0.03 * S, 2, 2.5)),
        matBrass
    );
    portalArch.position.set(0, hatchCenterY + hatchH * 0.5 + 0.05 * S, hatchCenterZ + 0.01 * S);
    animGroup.add(portalArch);

    const crestDecalMat = makeCanvasDecal('mat_tower_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.trimStone,
            primaryColor: pal.brass,
            accentColor: coreHex
        });
        ctx2d.strokeStyle = coreHex;
        ctx2d.lineWidth = Math.round(w * 0.028);
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.70, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.30, h * 0.50);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = `bold ${Math.round(w * 0.09)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LANE I', w * 0.5, h * 0.94, w * 0.72);
    }, {
        width: 512,
        height: 512,
        roughness: 0.34,
        metalness: 0.24,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 0.45,
        nightUseAccent: true
    });
    mountSurfaceDecal('tower_portal_crest', frontPortal, crestDecalMat, [0.64 * S, 0.84 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: hatchRecess,
        surfaceOffset: 0.008 * S,
        parent: animGroup
    });

    // Side (±X) Recessed Rune Arrow-Slits (using upAxis '+x'/'-x' directly)
    const slitY = L.shaftBaseY + L.shaftH * 0.74;
    const slitScale = 1 - (1 - L.shaftTaper) * 0.74;
    const slitWallX = L.shaftW * 0.5 * slitScale;
    const slitD = 0.18 * S;
    const slitRecess = 0.10 * S;
    const slitGlowGeo = makeRoundedBox(0.04 * S, 0.56 * S, 0.14 * S, 0.01 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const slitFrame = makeMesh(
            `tower_rune_slit_${sgn > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(slitD, 0.78 * S, 0.36 * S, 0.07 * S, slitRecess, 0.016 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrimStone
        );
        slitFrame.position.set(sgn * (slitWallX + slitRecess * 0.6), slitY, 0);
        const slitCore = makeMesh(`tower_rune_glow_${sgn > 0 ? 'l' : 'r'}`, slitGlowGeo, matCrystal, false);
        slitCore.position.set(sgn * (slitWallX + slitRecess * 0.65), slitY, 0);
        animGroup.add(slitFrame, slitCore);
    }
    slitGlowGeo.dispose();

    // Back (-Z) Vent Louver & Hanging Faction Banner (Back-3/4 Polish)
    const backVentY = L.shaftBaseY + L.shaftH * 0.72;
    const backWallZ = -(L.shaftD * 0.5 * (1 - (1 - L.shaftTaper) * 0.72));
    const backVent = markNamedPart(makeMesh(
        'tower_back_vent',
        makeRecessedPanel(0.76 * S, 0.64 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S, { upAxis: '-z' }),
        matIron
    ));
    backVent.position.set(0, backVentY, backWallZ - 0.08 * S);
    animGroup.add(backVent);

    const bannerTopY = L.shaftBaseY + L.shaftH * 0.50;
    const bannerWallZ = -(L.shaftD * 0.5 * (1 - (1 - L.shaftTaper) * 0.50));
    const bannerRodZ = bannerWallZ - 0.16 * S;
    const bannerBar = makeMesh('tower_banner_rod', makeRoundedBox(0.92 * S, 0.07 * S, 0.07 * S, 0.02 * S, 1, 2.5), matBrass);
    bannerBar.position.set(0, bannerTopY, bannerRodZ);
    animGroup.add(bannerBar);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `tower_banner_mount_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.34 * S, bannerTopY, bannerWallZ + 0.06 * S],
            [sgn * 0.34 * S, bannerTopY, bannerRodZ],
            0.024 * S,
            matIron,
            { parent: animGroup, embed: 0.02 * S }
        );
    }
    const bannerMesh = markNamedPart(makeMesh(
        'tower_back_banner',
        makeSubdividedSheet(0.68 * S, 1.05 * S, 0.03 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.78,
            curveZ: -0.05 * S, pleatAmp: 0.015 * S, pleatCount: 2, centered: false
        }),
        matCloth
    ));
    bannerMesh.position.set(0, bannerTopY - 0.02 * S, bannerRodZ - 0.01 * S);
    bannerMesh.receiveShadow = false;
    animGroup.add(bannerMesh);

    // ---- 3. Hero Asymmetric Lower Ancillaries (Strictly Below yawPivotY - 0.15*S) ----
    const capX = L.shaftW * 0.5 + 0.32 * S;
    const capBoxY = L.plinthH + L.collarH + 0.42 * S;
    const capacitorBox = markNamedPart(makeMesh(
        'arcane_capacitor_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.76 * S, 0.52 * S, 0.05 * S, 2, 2.5)),
        matIron
    ));
    capacitorBox.position.set(capX, capBoxY, 0.14 * S);
    animGroup.add(capacitorBox);

    const capTube = makeMesh(
        'arcane_capacitor_vial',
        makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.48 * S], [0, 0.48 * S]], lodSeg(12, 8)),
        matCrystal,
        false
    );
    capTube.position.set(capX + 0.12 * S, capBoxY - 0.20 * S, 0.28 * S);
    animGroup.add(capTube);

    makeStrutBetween(
        'arcane_conduit_upper',
        [capX - 0.12 * S, capBoxY + 0.26 * S, 0.14 * S],
        [L.shaftW * 0.44, capBoxY + 0.52 * S, 0.14 * S],
        0.045 * S,
        matBrass,
        { parent: animGroup, embed: 0.04 * S }
    );
    makeStrutBetween(
        'arcane_conduit_lower',
        [capX - 0.12 * S, capBoxY - 0.16 * S, 0.14 * S],
        [L.shaftW * 0.44, capBoxY - 0.16 * S, 0.14 * S],
        0.045 * S,
        matBrass,
        { parent: animGroup, embed: 0.04 * S }
    );

    const brazierX = -L.rPlinthTop * 0.66;
    const brazierZ = L.rPlinthTop * 0.32;
    const brazierPed = markNamedPart(makeMesh(
        'lane_brazier_pedestal',
        makeLatheProfile([
            [0, 0],
            [0.26 * S, 0],
            [0.20 * S, 0.16 * S],
            [0.16 * S, 0.54 * S],
            [0.28 * S, 0.74 * S],
            [0.24 * S, 0.80 * S],
            [0, 0.70 * S]
        ], 8, null, 30),
        matTrimStone
    ));
    brazierPed.position.set(brazierX, L.plinthH - 0.02 * S, brazierZ);
    animGroup.add(brazierPed);

    const brazierEmber = makeMesh(
        'lane_brazier_ember',
        makeFaceted(makeLatheProfile([[0, 0], [0.17 * S, 0.05 * S], [0.12 * S, 0.18 * S], [0, 0.24 * S]], 6)),
        matEmber,
        false
    );
    brazierEmber.position.set(brazierX, L.plinthH + 0.68 * S, brazierZ);
    animGroup.add(brazierEmber);

    // ---- 4. Cantilevered Crown Gallery & Rotary Slew Ring ----
    const deckGeo = makeLatheProfile([
        [0, 0],
        [L.rDeckBot, 0],
        [L.rDeckTop, L.deckH * 0.65],
        [L.rDeckTop, L.deckH],
        [L.rDeckTop - 0.08 * S, L.deckH + 0.03 * S],
        [0, L.deckH + 0.03 * S]
    ], 8, null, 35);
    const deckMesh = markNamedPart(makeMesh('tower_crown_gallery', deckGeo, matStone));
    deckMesh.position.set(0, L.deckBaseY, 0);
    deckMesh.rotation.y = Math.PI / 8;
    animGroup.add(deckMesh);

    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.30 * S, 0.22 * S, 0.03 * S, 2, 2.5));
    const rMerlon = L.rDeckTop * 0.84;
    for (let i = 0; i < 8; i++) {
        const ang = i * (Math.PI * 0.25);
        const m = makeMesh(`gallery_merlon_${i + 1}`, merlonGeo, matTrimStone);
        m.position.set(Math.sin(ang) * rMerlon, L.deckBaseY + L.deckH + 0.14 * S, Math.cos(ang) * rMerlon);
        m.rotation.y = ang;
        animGroup.add(m);
    }
    merlonGeo.dispose();

    const slewRingMesh = markNamedPart(makeMesh(
        'tower_slew_ring',
        makeLatheProfile([
            [0, 0],
            [L.rSlew, 0],
            [L.rSlew, 0.12 * S],
            [L.rSlew * 0.88, 0.16 * S],
            [0, 0.16 * S]
        ], lodSeg(16, 12), null, 30),
        matIron
    ));
    slewRingMesh.position.set(0, L.deckBaseY + L.deckH, 0);
    animGroup.add(slewRingMesh);

    // ---- 5. Rotary Crystal Turret Hierarchy (rotary_mechanism) ----
    const turretYawPivot = mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    });

    const turntableMesh = markNamedPart(makeMesh(
        'turret_turntable',
        makeLatheProfile([
            [0, 0],
            [L.rSlew * 0.90, 0],
            [L.rSlew * 0.86, 0.18 * S],
            [L.rSlew * 0.68, 0.26 * S],
            [0, 0.26 * S]
        ], 8, null, 30),
        matBrass
    ));
    turntableMesh.position.set(0, 0.04 * S, 0);
    turntableMesh.rotation.y = Math.PI / 8;
    turretYawPivot.add(turntableMesh);

    // Twin Sculpted Cradle Arms Supporting the Crystal Emitter
    const cradleArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.92 * S, 0.34 * S, 0.04 * S, 2, 2.5, 0.84));
    for (const sgn of [-1, 1]) {
        const arm = makeMesh(`turret_cradle_arm_${sgn > 0 ? 'l' : 'r'}`, cradleArmGeo, matIron);
        arm.position.set(sgn * 0.68 * S, 0.56 * S, 0.18 * S);
        arm.rotation.z = -sgn * 0.14;
        turretYawPivot.add(arm);

        const trunnionCap = makeMesh(
            `turret_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`,
            makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.08 * S], [0, 0.08 * S]], 10),
            matBrass
        );
        trunnionCap.position.set(sgn * 0.72 * S, L.coreLocalY, 0.18 * S);
        trunnionCap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        turretYawPivot.add(trunnionCap);
    }
    cradleArmGeo.dispose();

    // Optional Structure: 4 Angled Arcane Focus Pylons on Rotating Turntable
    if (hasShieldPylons) {
        const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 1.05 * S, 0.22 * S, 0.035 * S, 2, 2.5, 0.68));
        const pylonTipGeo = makeFaceted(makeLatheProfile([[0, 0], [0.10 * S, 0.06 * S], [0, 0.24 * S]], 6));
        for (let i = 0; i < 4; i++) {
            const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
            const px = Math.sin(ang) * (L.rSlew * 0.80);
            const pz = Math.cos(ang) * (L.rSlew * 0.80);
            const pGroup = makeOffsetGroup(turretYawPivot, `focus_pylon_offset_${i + 1}`, {
                pos: [px, 0.22 * S, pz],
                rot: [0, ang, 0]
            });
            const pMesh = makeMesh(`focus_pylon_${i + 1}`, pylonGeo, matTrimStone);
            pMesh.position.set(0, 0.48 * S, 0.14 * S);
            pMesh.rotation.x = 0.24;
            const pTip = makeMesh(`focus_pylon_tip_${i + 1}`, pylonTipGeo, matCrystal, false);
            pTip.position.set(0, 0.96 * S, 0.28 * S);
            pTip.rotation.x = 0.24;
            pGroup.add(pMesh, pTip);
        }
        pylonGeo.dispose();
        pylonTipGeo.dispose();
    }

    // Outer & Inner Spinning Gyro Rings
    const ringOuterPivot = mountPivotAtLocal('ring_outer_pivot', turretYawPivot, [0, L.coreLocalY, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    });

    const outerRingPts = [];
    const ringSegs = lodSeg(24, 16);
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        outerRingPts.push([Math.cos(a) * L.rRingOuter, 0, Math.sin(a) * L.rRingOuter]);
    }
    const outerRingMesh = markNamedPart(makeMesh(
        'crystal_gyro_ring_outer',
        makeTaperedTube(outerRingPts, 0.048 * S, { tubularSeg: ringSegs, radialSeg: 8, closed: true, profile: 'rect', aspect: 1.35 }),
        matBrass
    ));
    outerRingMesh.userData.allowFloat = true;
    ringOuterPivot.add(outerRingMesh);

    const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.02 * S, 1, 2.5));
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const stud = makeMesh(`outer_ring_stud_${i + 1}`, studGeo, matIron);
        stud.position.set(Math.cos(a) * L.rRingOuter, 0, Math.sin(a) * L.rRingOuter);
        stud.rotation.y = -a;
        stud.userData.allowFloat = true;
        ringOuterPivot.add(stud);
    }
    studGeo.dispose();

    const ringInnerPivot = mountPivotAtLocal('ring_inner_pivot', turretYawPivot, [0, L.coreLocalY, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.8 }
    });
    const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', { rot: [0.36, 0, 0.22] });

    const innerRingPts = [];
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        innerRingPts.push([Math.cos(a) * L.rRingInner, 0, Math.sin(a) * L.rRingInner]);
    }
    const innerRingMesh = markNamedPart(makeMesh(
        'crystal_gyro_ring_inner',
        makeTaperedTube(innerRingPts, 0.036 * S, { tubularSeg: ringSegs, radialSeg: 6, closed: true, profile: 'round' }),
        matBrass
    ));
    innerRingMesh.userData.allowFloat = true;
    ringInnerOffset.add(innerRingMesh);

    // Levitating Hero Crystal Core (`float_pivot -> core_pivot`)
    const floatPivot = mountPivotAtLocal('float_pivot', turretYawPivot, [0, L.coreLocalY, 0], {
        role: 'float_bob',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 0.7 }
    });

    const corePivot = mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    });

    const halfCryH = L.crystalH * 0.5;
    const rawCrystalGeo = makeLatheProfile([
        [0, -halfCryH],
        [L.rCrystal * 0.62, -halfCryH * 0.36],
        [L.rCrystal, 0.04 * S],
        [L.rCrystal * 0.72, halfCryH * 0.44],
        [0, halfCryH]
    ], 6);
    const heroCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(rawCrystalGeo), 0.16, 0.35);
    const heroCrystalMesh = markNamedPart(makeMesh('hero_crystal_core', heroCrystalGeo, matCrystal));
    heroCrystalMesh.userData.allowFloat = true;
    corePivot.add(heroCrystalMesh);

    const haloGeo = makeFaceted(makeLatheProfile([
        [0, -halfCryH * 1.12],
        [L.rCrystal * 1.16, 0.04 * S],
        [0, halfCryH * 1.12]
    ], 6));
    const haloMesh = makeMesh('hero_crystal_aura', haloGeo, matCrystalGlass, false);
    haloMesh.userData.allowFloat = true;
    corePivot.add(haloMesh);

    const claspRingPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        claspRingPts.push([Math.cos(a) * (L.rCrystal * 1.03), 0.04 * S, Math.sin(a) * (L.rCrystal * 1.03)]);
    }
    const claspMesh = makeMesh(
        'hero_crystal_clasp',
        makeTaperedTube(claspRingPts, 0.032 * S, { tubularSeg: 12, radialSeg: 6, closed: true }),
        matBrass
    );
    claspMesh.userData.allowFloat = true;
    corePivot.add(claspMesh);

    const shardCount = hasShieldPylons ? 4 : 2;
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.18 * S],
        [0.09 * S, 0],
        [0, 0.22 * S]
    ], 5)));
    for (let i = 0; i < shardCount; i++) {
        const a = (i / shardCount) * Math.PI * 2 + Math.PI * 0.25;
        const shard = makeMesh(`orbit_crystal_shard_${i + 1}`, shardGeo, matCrystal, false);
        shard.position.set(Math.cos(a) * (L.rCrystal * 1.68), (i % 2 === 0 ? 0.18 : -0.14) * S, Math.sin(a) * (L.rCrystal * 1.68));
        shard.rotation.z = 0.22;
        shard.rotation.y = -a;
        shard.userData.allowFloat = true;
        corePivot.add(shard);
    }
    shardGeo.dispose();

    // Forward Arcane Emitter (`barrel_pitch_pivot -> recoil_pivot`)
    const barrelPitchPivot = mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.coreLocalY, L.emitterOffsetZ], {
        role: 'barrel_pitch',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-35, 18] }
    });

    makeStrutBetween(
        'emitter_cradle_bridge_l',
        [0.64 * S, L.coreLocalY - 0.04 * S, 0.22 * S],
        [0.24 * S, L.coreLocalY, L.emitterOffsetZ - 0.02 * S],
        0.055 * S,
        matIron,
        { parent: turretYawPivot, embed: 0.03 * S }
    );
    makeStrutBetween(
        'emitter_cradle_bridge_r',
        [-0.64 * S, L.coreLocalY - 0.04 * S, 0.22 * S],
        [-0.24 * S, L.coreLocalY, L.emitterOffsetZ - 0.02 * S],
        0.055 * S,
        matIron,
        { parent: turretYawPivot, embed: 0.03 * S }
    );

    const recoilPivot = mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0], {
        role: 'barrel_recoil',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    });

    const emitterBezel = markNamedPart(makeMesh(
        'arcane_emitter_bezel',
        makeLatheProfile([
            [0, 0],
            [0.26 * S, 0],
            [0.28 * S, 0.14 * S],
            [0.22 * S, 0.24 * S],
            [0, 0.24 * S]
        ], 8, null, 30),
        matBrass
    ));
    emitterBezel.rotation.x = Math.PI * 0.5;
    recoilPivot.add(emitterBezel);

    const emitterLens = markNamedPart(makeMesh(
        'arcane_emitter_lens',
        makeFaceted(makeLatheProfile([[0, 0], [0.16 * S, 0.04 * S], [0, 0.16 * S]], 6)),
        matCrystal,
        false
    ));
    emitterLens.position.set(0, 0, 0.20 * S);
    emitterLens.rotation.x = Math.PI * 0.5;
    recoilPivot.add(emitterLens);

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.08 * S, 0.30 * S, 0.015 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const prong = makeMesh(`emitter_focus_prong_${sgn > 0 ? 'l' : 'r'}`, prongGeo, matIron);
        prong.position.set(sgn * 0.22 * S, 0, 0.22 * S);
        recoilPivot.add(prong);
    }
    prongGeo.dispose();

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, 0.38 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'projectile'] });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.shaftD * 0.5 + 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', turretYawPivot, [0, L.coreLocalY + halfCryH + 0.26 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(plinthColliders, { name: 'col_tower_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaftMesh, deckMesh], { name: 'col_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(turretYawPivot, { name: 'col_tower_crystal_head', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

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