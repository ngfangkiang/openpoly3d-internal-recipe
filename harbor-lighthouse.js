// Asset: harbor_lighthouse | Pack: airport_port | OpenPoly3D V1.0 Recipe
// 16D_world_landmark: 28.5m coastal harbor lighthouse with striped tower, corbeled gallery, rotating Fresnel beacon, and asymmetric keeper's annex.

export const meta = {
    id: 'harbor_lighthouse',
    name: 'Harbor Lighthouse Landmark',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'harbor_navigation'],
    sceneTags: ['landmark', 'lighthouse', 'harbor', 'port', 'maritime', 'tower', 'beacon', 'coastal', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_white', options: ['crimson_white', 'navy_cream', 'slate_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasKeeperAnnex: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Harbor Beacon', values: { colorway: 'crimson_white', accentColor: '', spireRatio: 1.0, hasKeeperAnnex: true, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pier Tower', values: { colorway: 'navy_cream', accentColor: '', spireRatio: 0.85, hasKeeperAnnex: false, hasFloodlights: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Coastal Lighthouse', values: { colorway: 'crimson_white', accentColor: '', spireRatio: 1.15, hasKeeperAnnex: true, hasFloodlights: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Storm Beacon', values: { colorway: 'slate_brass', accentColor: '#FF9E2C', spireRatio: 1.05, hasKeeperAnnex: true, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Navy Solo Beacon', values: { colorway: 'navy_cream', accentColor: '#00E5FF', spireRatio: 0.95, hasKeeperAnnex: false, hasFloodlights: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['harbor_tugboat', 'container_gantry_crane', 'coastal_breakwater_pier', 'maritime_buoy_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeFlaredRoof, makeStrutBetween, placeOnPlinth, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, bakeConvexEdgeHighlight,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_white', 'navy_cream', 'slate_brass'], 'crimson_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.85, 1.15, 1.0);
    const hasKeeperAnnex = options.hasKeeperAnnex !== undefined ? Boolean(options.hasKeeperAnnex) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasKeeperAnnex, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_white: {
            plaster: '#F4EFE6', stripe: '#C93B4B', stone: '#6E7782',
            iron: '#333A44', brass: '#D4A24C', roof: '#2B3E50',
            wood: '#8C5A32', glow: '#FFB347', winGlow: '#FFD27D'
        },
        navy_cream: {
            plaster: '#FFF6E5', stripe: '#244E82', stone: '#78828E',
            iron: '#2C3440', brass: '#D8AA54', roof: '#1F3A52',
            wood: '#7A4E2C', glow: '#00E5FF', winGlow: '#FFE099'
        },
        slate_brass: {
            plaster: '#C5CDD6', stripe: '#434E5E', stone: '#4B535E',
            iron: '#252A32', brass: '#D9A441', roof: '#2E4745',
            wood: '#6E4726', glow: '#FF9E2C', winGlow: '#FFC86B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        apronW: 11.6 * S, apronH: 0.65 * S, apronD: 10.6 * S,
        plinthW: 9.8 * S, plinthH: 1.85 * S, plinthD: 8.8 * S,
        plinthTopY: 2.47 * S,
        rTowerBase: 3.15 * S, rTowerTop: 2.02 * S,
        shaftH: 17.8 * S * spireRatio,
        rGallery: 2.95 * S, galleryH: 1.15 * S,
        rLantern: 1.84 * S, lanternH: 2.35 * S, kneeH: 0.85 * S,
        rCupola: 2.08 * S, cupolaH: 2.15 * S, spireH: 1.65 * S,
        hasKeeperAnnex, hasFloodlights
    });

    const shaftBaseY = L.plinthTopY - 0.04 * S;
    const shaftTopY = shaftBaseY + L.shaftH;
    const galleryDeckY = shaftTopY + L.galleryH;
    const lanternBaseY = galleryDeckY + L.kneeH;
    const lanternTopY = lanternBaseY + L.lanternH;
    const cupolaTopY = lanternTopY + L.cupolaH;
    const apexY = cupolaTopY + L.spireH;
    const evalTowerRadius = (t) => L.rTowerBase + (L.rTowerTop - L.rTowerBase) * t;

    const matStone = makeMat('mat_lh_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matPlaster = makeMat('mat_lh_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matStripe = makeMat('mat_lh_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
    });
    const matWood = makeMat('mat_lh_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.04,
        microTexture: true, microKind: 'wood'
    });
    const matIron = makeMat('mat_lh_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_lh_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRoof = makeMat('mat_lh_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.46, metalness: 0.22,
        microTexture: true, microKind: 'roof_tiles'
    });
    const matGlass = makeMat('mat_lh_glass', 'glass_clear', {
        color: '#9AD8F5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false
    });
    const matBeacon = makeMat('mat_lh_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matWindow = makeMat('mat_lh_window', 'emissive_core', {
        color: pal.winGlow, roughness: 0.16, metalness: 0.10,
        emissive: pal.winGlow, emissiveIntensity: nightMode ? 1.15 : 0.14,
        dayEmissive: pal.winGlow, dayEmissiveIntensity: 0.14,
        nightEmissive: pal.winGlow, nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lh_stone) matByName.mat_lh_stone.color.set(p.stone);
        if (matByName.mat_lh_plaster) matByName.mat_lh_plaster.color.set(p.plaster);
        if (matByName.mat_lh_stripe) matByName.mat_lh_stripe.color.set(p.stripe);
        if (matByName.mat_lh_wood) matByName.mat_lh_wood.color.set(p.wood);
        if (matByName.mat_lh_iron) matByName.mat_lh_iron.color.set(p.iron);
        if (matByName.mat_lh_brass) matByName.mat_lh_brass.color.set(p.brass);
        if (matByName.mat_lh_roof) matByName.mat_lh_roof.color.set(p.roof);
        if (matByName.mat_lh_beacon) {
            matByName.mat_lh_beacon.color.set(g);
            setDayEmissive(matByName.mat_lh_beacon, g, 0.45);
            setNightEmissive(matByName.mat_lh_beacon, g, 1.85);
        }
        if (matByName.mat_lh_window) {
            matByName.mat_lh_window.color.set(p.winGlow);
            setDayEmissive(matByName.mat_lh_window, p.winGlow, 0.14);
            setNightEmissive(matByName.mat_lh_window, p.winGlow, 1.15);
        }
    });

    const towerColliderTargets = [];

    // 1. Breakwater Apron & Stepped Granite Plinth
    const apron = markNamedPart(makeMesh('lh_breakwater_apron', makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.18 * S, 2, 2.4), matStone));
    apron.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(apron);

    const plinth = markNamedPart(makeMesh('lh_granite_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.16 * S, 2, 2.45, 0.94)), matStone));
    plinth.position.set(0, L.apronH + L.plinthH * 0.5 - 0.03 * S, 0);
    animGroup.add(plinth);

    const plinthCornice = makeMesh('lh_plinth_cornice', makeRoundedBox(L.plinthW + 0.34 * S, 0.24 * S, L.plinthD + 0.34 * S, 0.07 * S, 1, 2.5), matPlaster);
    plinthCornice.position.set(0, L.plinthTopY - 0.10 * S, 0);
    animGroup.add(plinthCornice);

    // Mooring bollards on outer breakwater apron corners
    const bollardGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.24 * S, 0.10 * S], [0.15 * S, 0.14 * S],
        [0.14 * S, 0.48 * S], [0.22 * S, 0.54 * S], [0.20 * S, 0.62 * S], [0, 0.64 * S]
    ], 12);
    for (const [bx, bz, tag] of [
        [-0.90, 0.88, 'fl'], [0.90, 0.88, 'fr'], [-0.90, -0.88, 'bl'], [0.90, -0.88, 'br']
    ]) {
        const bol = makeMesh(`lh_mooring_bollard_${tag}`, bollardGeo, matIron);
        placeOnPlinth(bol, apron, { xRatio: bx, zRatio: bz, margin: 0.28 * S, embed: 0.03 * S });
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    // Front granite stair flight (+Z) with stepped cheek walls
    const stairBaseZ = L.plinthD * 0.5 - 0.12 * S;
    for (let si = 0; si < 3; si++) {
        const stepH = 0.58 * S;
        const stepD = 0.52 * S;
        const stepW = (2.60 - si * 0.06) * S;
        const step = makeMesh(`lh_entry_step_${si + 1}`, makeRoundedBox(stepW, stepH, stepD, 0.05 * S, 1, 2.5), matStone);
        step.position.set(0, L.apronH + stepH * (si + 0.5) - 0.02 * S, stairBaseZ + (2 - si) * 0.46 * S + 0.20 * S);
        animGroup.add(step);
    }
    const cheekGeo = makeRoundedBox(0.30 * S, 1.50 * S, 1.56 * S, 0.06 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`lh_stair_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matStone);
        cheek.position.set(sx * 1.48 * S, L.apronH + 0.72 * S, stairBaseZ + 0.62 * S);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // 2. Striped Tapered Cylindrical Lighthouse Tower
    const baseDrumGeo = makeLatheProfile([
        [0, 0], [L.rTowerBase + 0.42 * S, 0], [L.rTowerBase + 0.36 * S, 0.45 * S],
        [L.rTowerBase + 0.14 * S, 1.15 * S], [L.rTowerBase + 0.04 * S, 1.45 * S], [0, 1.45 * S]
    ], 24);
    const baseDrum = markNamedPart(makeMesh('lh_tower_base_drum', baseDrumGeo, matStone));
    baseDrum.position.set(0, shaftBaseY, 0);
    animGroup.add(baseDrum);
    towerColliderTargets.push(baseDrum);
    baseDrumGeo.dispose();

    const bandCount = 5;
    const bandH = L.shaftH / bandCount;
    for (let bi = 0; bi < bandCount; bi++) {
        const t0 = bi / bandCount;
        const t1 = (bi + 1) / bandCount;
        const r0 = evalTowerRadius(t0);
        const r1 = evalTowerRadius(t1);
        const bandGeo = makeLatheProfile([
            [0, 0], [r0, 0], [r1, bandH + 0.02 * S], [0, bandH + 0.02 * S]
        ], 24);
        const bandMat = bi % 2 === 0 ? matPlaster : matStripe;
        const band = markNamedPart(makeMesh(`lh_tower_band_${bi + 1}`, bandGeo, bandMat));
        band.position.set(0, shaftBaseY + bi * bandH, 0);
        animGroup.add(band);
        towerColliderTargets.push(band);
        bandGeo.dispose();

        if (bi > 0) {
            const rBelt = r0 + 0.09 * S;
            const beltGeo = makeLatheProfile([
                [0, -0.11 * S], [rBelt - 0.04 * S, -0.11 * S], [rBelt, -0.05 * S],
                [rBelt, 0.05 * S], [rBelt - 0.04 * S, 0.11 * S], [0, 0.11 * S]
            ], 24);
            const belt = makeMesh(`lh_tower_belt_${bi}`, beltGeo, matIron);
            belt.position.set(0, shaftBaseY + bi * bandH, 0);
            animGroup.add(belt);
            beltGeo.dispose();
        }
    }

    // 6 Spiraling Nautical Porthole Windows (front, flanks, back)
    const rPorthole = 0.42 * S;
    const portholeRingGeo = new THREE.TorusGeometry(rPorthole, 0.08 * S, 8, 16);
    const portholePaneGeo = new THREE.CylinderGeometry(rPorthole * 0.86, rPorthole * 0.86, 0.18 * S, 14);
    portholePaneGeo.rotateX(Math.PI * 0.5);
    const portholeSpecs = [
        [0.24, 0], [0.38, Math.PI * 0.42], [0.52, Math.PI],
        [0.64, -Math.PI * 0.42], [0.76, 0], [0.86, Math.PI]
    ];
    for (let pi = 0; pi < portholeSpecs.length; pi++) {
        const [pt, pAng] = portholeSpecs[pi];
        const py = shaftBaseY + L.shaftH * pt;
        const pr = evalTowerRadius(pt);
        const px = Math.sin(pAng) * (pr - 0.03 * S);
        const pz = Math.cos(pAng) * (pr - 0.03 * S);

        const pFrame = makeMesh(`lh_porthole_frame_${pi + 1}`, portholeRingGeo, matBrass);
        pFrame.position.set(px, py, pz);
        pFrame.rotation.y = pAng;
        animGroup.add(pFrame);

        const pPane = makeMesh(`lh_porthole_glass_${pi + 1}`, portholePaneGeo, matWindow, false);
        pPane.position.set(Math.sin(pAng) * (pr - 0.08 * S), py, Math.cos(pAng) * (pr - 0.08 * S));
        pPane.rotation.y = pAng;
        animGroup.add(pPane);
    }
    portholeRingGeo.dispose();
    portholePaneGeo.dispose();

    // 3. Entrance Porch, Recessed Vestibule & Articulated Timber Door (+Z)
    const porchZ = L.rTowerBase + 0.15 * S;
    const porch = markNamedPart(makeMesh('lh_entry_porch', makeRoundedBox(2.65 * S, 3.15 * S, 1.65 * S, 0.08 * S, 2, 2.5), matStone));
    porch.position.set(0, L.plinthTopY + 1.54 * S, porchZ);
    animGroup.add(porch);

    const porchRoof = markNamedPart(makeMesh('lh_porch_roof', makeFlaredRoof(2.95 * S, 0.78 * S, 1.95 * S, 0.14 * S, 0.04 * S, { ridgeAxis: 'z' }), matRoof));
    porchRoof.position.set(0, L.plinthTopY + 3.08 * S, porchZ + 0.06 * S);
    animGroup.add(porchRoof);

    const vestibule = markNamedPart(makeMesh('lh_entry_vestibule', makeRecessedPanel(1.56 * S, 2.28 * S, 0.62 * S, 0.22 * S, 0.44 * S, 0.04 * S), matIron));
    vestibule.position.set(0, L.plinthTopY + 1.12 * S, porchZ + 0.64 * S);
    animGroup.add(vestibule);

    // Articulated Door hinged on viewer-left (-X jamb)
    const doorW = 1.08 * S;
    const doorH = 1.84 * S;
    const entryDoorPivot = mountPivotAtLocal('entry_door_pivot', animGroup, [-doorW * 0.5, L.plinthTopY + 0.96 * S, porchZ + 0.88 * S], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-105, 0] }
    });
    const doorLeaf = markNamedPart(makeMesh('lh_entry_door_leaf', makeRoundedBox(doorW, doorH, 0.10 * S, 0.025 * S, 1, 2.5), matWood));
    doorLeaf.position.set(doorW * 0.5, 0, 0);
    entryDoorPivot.add(doorLeaf);

    const doorWin = makeMesh('lh_entry_door_window', new THREE.CylinderGeometry(0.18 * S, 0.18 * S, 0.13 * S, 12), matWindow, false);
    doorWin.rotation.x = Math.PI * 0.5;
    doorWin.position.set(doorW * 0.5, 0.36 * S, 0);
    entryDoorPivot.add(doorWin);

    const doorHandle = makeMesh('lh_entry_door_handle', makeRoundedBox(0.08 * S, 0.24 * S, 0.14 * S, 0.02 * S, 1, 2.5), matBrass);
    doorHandle.position.set(doorW - 0.14 * S, -0.04 * S, 0.08 * S);
    entryDoorPivot.add(doorHandle);

    // 512px Harbor Beacon Plaque Decal
    const matPlaque = makeCanvasDecal('mat_lh_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E252E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        drawCivilizationMotif(ctx2d, h - 44, h - 44, 'maritime_anchor', {
            bgColor: '#1E252E', primaryColor: pal.brass, accentColor: glowHex, transparentBg: true
        });
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HARBOR BEACON 07', w * 0.56, h * 0.52, w * 0.68);
    }, { width: 512, height: 160, dayEmissive: pal.brass, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('lh_harbor_plaque', porch, matPlaque, [2.15 * S, 0.56 * S], {
        face: '+z', offsetUV: [0, 1.08 * S], surfaceOffset: 0.018 * S, parent: animGroup
    });

    // 4. Exterior Maintenance Ladder on Back (-Z) for 360-degree detail
    const ladderBotY = shaftBaseY + 1.8 * S;
    const ladderTopY = shaftTopY - 0.35 * S;
    const ladderBotZ = -(evalTowerRadius(0.10) + 0.36 * S);
    const ladderTopZ = -(evalTowerRadius(0.98) + 0.36 * S);
    for (const sx of [-1, 1]) {
        const rail = makeStrutBetween(
            `lh_ladder_rail_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.24 * S, ladderBotY, ladderBotZ],
            [sx * 0.24 * S, ladderTopY, ladderTopZ],
            0.045 * S, matIron, { embed: 0.04 * S, radialSeg: 6, parent: animGroup }
        );
        void rail;
    }
    for (let li = 0; li < 8; li++) {
        const u = (li + 0.5) / 8;
        const ry = ladderBotY + (ladderTopY - ladderBotY) * u;
        const rz = ladderBotZ + (ladderTopZ - ladderBotZ) * u;
        makeStrutBetween(`lh_ladder_rung_${li + 1}`, [-0.24 * S, ry, rz], [0.24 * S, ry, rz], 0.032 * S, matIron, { embed: 0.02 * S, radialSeg: 6, parent: animGroup });
        if (li % 2 === 1) {
            const wallZ = -evalTowerRadius(0.10 + u * 0.88);
            makeStrutBetween(`lh_ladder_brace_${li + 1}`, [0, ry, rz], [0, ry, wallZ], 0.04 * S, matIron, { embed: 0.14 * S, radialSeg: 6, parent: animGroup });
        }
    }

    // 5. Corbeled Gallery Deck, Brackets & Iron Balustrade
    const galleryGeo = makeLatheProfile([
        [0, 0], [L.rTowerTop - 0.05 * S, 0], [L.rTowerTop + 0.28 * S, 0.35 * S],
        [L.rGallery - 0.15 * S, 0.85 * S], [L.rGallery, 0.92 * S],
        [L.rGallery, L.galleryH], [0, L.galleryH]
    ], 24);
    const galleryDeck = markNamedPart(makeMesh('lh_gallery_deck', galleryGeo, matIron));
    galleryDeck.position.set(0, shaftTopY, 0);
    animGroup.add(galleryDeck);
    towerColliderTargets.push(galleryDeck);
    galleryGeo.dispose();

    for (let ci = 0; ci < 8; ci++) {
        const ang = (ci / 8) * Math.PI * 2;
        const pWall = [Math.sin(ang) * (L.rTowerTop - 0.04 * S), shaftTopY - 0.72 * S, Math.cos(ang) * (L.rTowerTop - 0.04 * S)];
        const pEdge = [Math.sin(ang) * (L.rGallery - 0.24 * S), shaftTopY + 0.86 * S, Math.cos(ang) * (L.rGallery - 0.24 * S)];
        makeStrutBetween(`lh_gallery_corbel_${ci + 1}`, pWall, pEdge, 0.11 * S, matIron, { embed: 0.16 * S, radialSeg: 6, parent: animGroup });
    }

    const rRail = L.rGallery - 0.14 * S;
    const railH = 1.12 * S;
    const postGeo = new THREE.CylinderGeometry(0.05 * S, 0.055 * S, railH, 6);
    for (let ri = 0; ri < 12; ri++) {
        const ang = (ri / 12) * Math.PI * 2;
        const post = makeMesh(`lh_gallery_post_${ri + 1}`, postGeo, matIron);
        post.position.set(Math.sin(ang) * rRail, galleryDeckY + railH * 0.5 - 0.04 * S, Math.cos(ang) * rRail);
        animGroup.add(post);
    }
    postGeo.dispose();

    const topRailGeo = new THREE.TorusGeometry(rRail, 0.065 * S, 8, 24);
    topRailGeo.rotateX(Math.PI * 0.5);
    const topRail = markNamedPart(makeMesh('lh_gallery_handrail_top', topRailGeo, matBrass));
    topRail.position.set(0, galleryDeckY + railH - 0.04 * S, 0);
    const midRail = makeMesh('lh_gallery_handrail_mid', topRailGeo, matIron);
    midRail.scale.set(1, 0.75, 1);
    midRail.position.set(0, galleryDeckY + railH * 0.52, 0);
    animGroup.add(topRail, midRail);
    topRailGeo.dispose();

    // 6. Lantern Room, Mullions & Rotating Fresnel Beacon
    const kneeGeo = makeLatheProfile([
        [0, 0], [L.rLantern + 0.14 * S, 0], [L.rLantern + 0.12 * S, L.kneeH], [0, L.kneeH]
    ], 20);
    const lanternKnee = markNamedPart(makeMesh('lh_lantern_knee_wall', kneeGeo, matIron));
    lanternKnee.position.set(0, galleryDeckY - 0.03 * S, 0);
    animGroup.add(lanternKnee);
    kneeGeo.dispose();

    const lanternGlassGeo = new THREE.CylinderGeometry(L.rLantern, L.rLantern, L.lanternH, 20, 1, true);
    const lanternGlass = markNamedPart(makeMesh('lh_lantern_glass', lanternGlassGeo, matGlass, false));
    lanternGlass.position.set(0, lanternBaseY + L.lanternH * 0.5, 0);
    animGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const mullionGeo = new THREE.CylinderGeometry(0.055 * S, 0.055 * S, L.lanternH + 0.08 * S, 6);
    for (let mi = 0; mi < 8; mi++) {
        const ang = (mi / 8) * Math.PI * 2 + Math.PI / 8;
        const mul = makeMesh(`lh_lantern_mullion_${mi + 1}`, mullionGeo, matIron);
        mul.position.set(Math.sin(ang) * (L.rLantern + 0.05 * S), lanternBaseY + L.lanternH * 0.5, Math.cos(ang) * (L.rLantern + 0.05 * S));
        animGroup.add(mul);
    }
    mullionGeo.dispose();

    // Rotating Fresnel Lens Rig (Zeroed Rest Pose, centered on lantern axis)
    const lanternCenterY = lanternBaseY + L.lanternH * 0.5;
    const beaconRotorPivot = mountPivotAtLocal('beacon_rotor_pivot', animGroup, [0, lanternCenterY, 0], {
        role: 'beacon_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 6, spinAxis: 'y' }
    });

    const fresnelBaseGeo = makeLatheProfile([
        [0, -1.12 * S], [0.92 * S, -1.12 * S], [0.82 * S, -0.78 * S], [0.64 * S, -0.68 * S], [0, -0.68 * S]
    ], 16);
    const fresnelBase = markNamedPart(makeMesh('lh_fresnel_pedestal', fresnelBaseGeo, matBrass));
    beaconRotorPivot.add(fresnelBase);
    fresnelBaseGeo.dispose();

    const fresnelCoreGeo = makeLatheProfile([
        [0, -0.68 * S], [0.58 * S, -0.68 * S], [0.84 * S, -0.35 * S], [0.92 * S, 0],
        [0.84 * S, 0.35 * S], [0.58 * S, 0.68 * S], [0, 0.68 * S]
    ], 18);
    const fresnelCore = markNamedPart(makeMesh('lh_fresnel_core', fresnelCoreGeo, matBeacon, false));
    beaconRotorPivot.add(fresnelCore);
    fresnelCoreGeo.dispose();

    const bullseyeRingGeo = new THREE.TorusGeometry(0.46 * S, 0.065 * S, 8, 16);
    const bullseyeDiscGeo = new THREE.CylinderGeometry(0.38 * S, 0.38 * S, 0.12 * S, 14);
    bullseyeDiscGeo.rotateX(Math.PI * 0.5);
    for (const sz of [-1, 1]) {
        const bRing = makeMesh(`lh_fresnel_bullseye_ring_${sz > 0 ? 'f' : 'b'}`, bullseyeRingGeo, matBrass);
        bRing.position.set(0, 0, sz * 0.92 * S);
        beaconRotorPivot.add(bRing);
        const bDisc = makeMesh(`lh_fresnel_bullseye_lens_${sz > 0 ? 'f' : 'b'}`, bullseyeDiscGeo, matBeacon, false);
        bDisc.position.set(0, 0, sz * 0.90 * S);
        beaconRotorPivot.add(bDisc);
    }
    bullseyeRingGeo.dispose();
    bullseyeDiscGeo.dispose();

    // 7. Cupola Dome, Ventilator Ball & Lightning Spire
    const cupolaGeo = makeLatheProfile([
        [0, 0], [L.rCupola + 0.22 * S, 0], [L.rCupola + 0.18 * S, 0.24 * S],
        [L.rCupola * 0.92, 0.65 * S], [L.rCupola * 0.72, 1.32 * S],
        [L.rCupola * 0.42, 1.88 * S], [0.32 * S, L.cupolaH], [0, L.cupolaH]
    ], 22);
    const cupola = markNamedPart(makeMesh('lh_cupola_dome', cupolaGeo, matRoof));
    cupola.position.set(0, lanternTopY - 0.04 * S, 0);
    animGroup.add(cupola);
    towerColliderTargets.push(cupola);
    cupolaGeo.dispose();

    const ventBall = markNamedPart(makeMesh('lh_vent_ball', new THREE.SphereGeometry(0.42 * S, 12, 10), matBrass));
    ventBall.position.set(0, cupolaTopY + 0.28 * S, 0);
    animGroup.add(ventBall);

    const spireRod = makeMesh('lh_lightning_spire', new THREE.CylinderGeometry(0.04 * S, 0.10 * S, L.spireH, 8), matBrass);
    spireRod.position.set(0, cupolaTopY + L.spireH * 0.5 + 0.12 * S, 0);
    animGroup.add(spireRod);

    const vaneBar = makeMesh('lh_weathervane_bar', makeRoundedBox(1.25 * S, 0.08 * S, 0.08 * S, 0.02 * S, 1, 2.5), matBrass);
    vaneBar.position.set(0, cupolaTopY + L.spireH * 0.68, 0);
    animGroup.add(vaneBar);

    const aviationBeacon = makeMesh('lh_aviation_beacon', new THREE.SphereGeometry(0.20 * S, 10, 8), matBeacon, false);
    aviationBeacon.position.set(0, apexY + 0.10 * S, 0);
    animGroup.add(aviationBeacon);

    // 8. Macro Asymmetric Focal Accent: Keeper's Cottage Annex + Chimney + Foghorn Mast
    const annexColliderTargets = [];
    if (hasKeeperAnnex) {
        const annexX = -3.15 * S;
        const annexZ = -0.45 * S;
        const annexW = 3.25 * S;
        const annexH = 2.85 * S;
        const annexD = 4.10 * S;

        const annexBody = markNamedPart(makeMesh('lh_keeper_annex', makeRoundedBox(annexW, annexH, annexD, 0.10 * S, 2, 2.5), matPlaster));
        annexBody.position.set(annexX, L.plinthTopY + annexH * 0.5 - 0.04 * S, annexZ);
        animGroup.add(annexBody);
        annexColliderTargets.push(annexBody);

        const annexRoof = markNamedPart(makeMesh('lh_annex_roof', makeFlaredRoof(annexW + 0.48 * S, 1.15 * S, annexD + 0.52 * S, 0.16 * S, 0.05 * S, { ridgeAxis: 'z' }), matRoof));
        annexRoof.position.set(annexX, L.plinthTopY + annexH - 0.08 * S, annexZ);
        animGroup.add(annexRoof);
        annexColliderTargets.push(annexRoof);

        const chimney = markNamedPart(makeMesh('lh_annex_chimney', makeRoundedBox(0.68 * S, 2.45 * S, 0.68 * S, 0.06 * S, 1, 2.5), matStone));
        chimney.position.set(annexX - annexW * 0.44, L.plinthTopY + annexH + 0.62 * S, annexZ - 0.85 * S);
        animGroup.add(chimney);

        const chimneyCap = makeMesh('lh_chimney_cap', makeRoundedBox(0.84 * S, 0.16 * S, 0.84 * S, 0.04 * S, 1, 2.5), matIron);
        chimneyCap.position.set(chimney.position.x, chimney.position.y + 1.24 * S, chimney.position.z);
        animGroup.add(chimneyCap);

        const annexWinFrameGeo = makeRoundedBox(0.18 * S, 0.96 * S, 0.84 * S, 0.04 * S, 1, 2.5);
        const annexWinPaneGeo = makeRoundedBox(0.22 * S, 0.72 * S, 0.62 * S, 0.02 * S, 1, 2.5);
        for (const wz of [-0.95 * S, 0.85 * S]) {
            const wf = makeMesh(`lh_annex_win_frame_${wz > 0 ? 'f' : 'b'}`, annexWinFrameGeo, matIron);
            wf.position.set(annexX - annexW * 0.5 - 0.02 * S, L.plinthTopY + 1.55 * S, annexZ + wz);
            animGroup.add(wf);
            const wp = makeMesh(`lh_annex_win_pane_${wz > 0 ? 'f' : 'b'}`, annexWinPaneGeo, matWindow, false);
            wp.position.set(annexX - annexW * 0.5 - 0.03 * S, L.plinthTopY + 1.55 * S, annexZ + wz);
            animGroup.add(wp);
        }
        annexWinFrameGeo.dispose();
        annexWinPaneGeo.dispose();

        // Asymmetric Brass Foghorn & Radio Mast on +X plinth flank
        const mastBaseX = 3.95 * S;
        const mastBaseZ = -1.45 * S;
        const mastPost = markNamedPart(makeMesh('lh_foghorn_mast', new THREE.CylinderGeometry(0.12 * S, 0.16 * S, 4.4 * S, 10), matIron));
        mastPost.position.set(mastBaseX, L.plinthTopY + 2.15 * S, mastBaseZ);
        animGroup.add(mastPost);

        const hornGeo = makeLatheProfile([
            [0, 0], [0.10 * S, 0], [0.14 * S, 0.35 * S], [0.34 * S, 0.78 * S], [0, 0.78 * S]
        ], 12);
        hornGeo.rotateX(Math.PI * 0.5);
        for (const sy of [0, 0.62 * S]) {
            const horn = makeMesh(`lh_foghorn_trumpet_${sy > 0 ? 'top' : 'bot'}`, hornGeo, matBrass);
            horn.position.set(mastBaseX, L.plinthTopY + 3.45 * S + sy, mastBaseZ + 0.08 * S);
            animGroup.add(horn);
        }
        hornGeo.dispose();
    }

    // 9. Harbor Pier Floodlights & Lifebuoys
    if (hasFloodlights) {
        const lampPostGeo = makeRoundedBox(0.36 * S, 1.15 * S, 0.36 * S, 0.06 * S, 1, 2.5);
        const lampHeadGeo = makeRoundedBox(0.46 * S, 0.32 * S, 0.46 * S, 0.06 * S, 1, 2.5);
        const lampLensGeo = new THREE.SphereGeometry(0.18 * S, 8, 6);
        const floodCorners = [
            [-0.86, 0.84, 'fl'], [0.86, 0.84, 'fr'], [-0.86, -0.84, 'bl'], [0.86, -0.84, 'br']
        ];
        for (const [fx, fz, tag] of floodCorners) {
            const fPost = makeMesh(`lh_floodlight_post_${tag}`, lampPostGeo, matIron);
            placeOnPlinth(fPost, plinth, { xRatio: fx, zRatio: fz, margin: 0.35 * S, embed: 0.04 * S });
            animGroup.add(fPost);
            const fHead = makeMesh(`lh_floodlight_head_${tag}`, lampHeadGeo, matBrass);
            fHead.position.set(fPost.position.x, fPost.position.y + 0.64 * S, fPost.position.z);
            animGroup.add(fHead);
            const fLens = makeMesh(`lh_floodlight_lens_${tag}`, lampLensGeo, matBeacon, false);
            fLens.position.set(fPost.position.x, fPost.position.y + 0.76 * S, fPost.position.z);
            animGroup.add(fLens);
        }
        lampPostGeo.dispose();
        lampHeadGeo.dispose();
        lampLensGeo.dispose();

        const buoyGeo = new THREE.TorusGeometry(0.34 * S, 0.11 * S, 8, 16);
        for (const sx of [-1, 1]) {
            const buoy = makeMesh(`lh_lifebuoy_${sx > 0 ? 'l' : 'r'}`, buoyGeo, matStripe);
            buoy.position.set(sx * 2.55 * S, L.plinthTopY - 0.72 * S, L.plinthD * 0.5 + 0.12 * S);
            animGroup.add(buoy);
        }
        buoyGeo.dispose();
    }

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, stairBaseZ + 1.55 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, apexY + 0.25 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('beacon_emitter', beaconRotorPivot, [0, 0, 1.05 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_status'] });

    addAutoCollider([apron, plinth], { name: 'col_lh_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(towerColliderTargets, { name: 'col_lh_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (annexColliderTargets.length > 0) {
        addAutoCollider(annexColliderTargets, { name: 'col_lh_annex', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}