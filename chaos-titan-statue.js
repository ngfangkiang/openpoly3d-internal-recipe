// Asset: chaos_titan_statue | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Monumental Chaos Titan Statue on stepped obsidian plinth with greatsword, rift orb, iron halo & flanking braziers.

export const meta = {
    id: 'chaos_titan_statue',
    name: 'Chaos Titan Statue',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_statue', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['statue', 'titan', 'chaos', 'volcanic', 'obsidian', 'monument', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_magma', options: ['obsidian_magma', 'ashen_abyss', 'brimstone_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        statueHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasChaosBraziers: { type: 'boolean', group: 'structure', default: true },
        hasRunicHalo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Magma Titan', values: { colorway: 'obsidian_magma', accentColor: '', statueHeightRatio: 1.0, hasChaosBraziers: true, hasRunicHalo: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Shrine Idol', values: { colorway: 'brimstone_gold', accentColor: '', statueHeightRatio: 0.85, hasChaosBraziers: false, hasRunicHalo: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Colossal Chaos Sovereign', values: { colorway: 'obsidian_magma', accentColor: '', statueHeightRatio: 1.15, hasChaosBraziers: true, hasRunicHalo: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Abyssal Rift Awakening', values: { colorway: 'ashen_abyss', accentColor: '#FF3B6B', statueHeightRatio: 1.05, hasChaosBraziers: true, hasRunicHalo: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Brimstone Halo Sentinel', values: { colorway: 'brimstone_gold', accentColor: '#00E5FF', statueHeightRatio: 0.95, hasChaosBraziers: false, hasRunicHalo: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['volcanic_obsidian_obelisk', 'magma_forge_brazier', 'basalt_lava_bridge', 'chaos_runic_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
        makeCurvedPatch, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        buildHeroBlade, buildSculptedWeaponGrip, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_magma', 'ashen_abyss', 'brimstone_gold'], 'obsidian_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const statueHeightRatio = clamp(options.statueHeightRatio, 0.85, 1.15, 1.0);
    const hasChaosBraziers = options.hasChaosBraziers !== undefined ? Boolean(options.hasChaosBraziers) : true;
    const hasRunicHalo = options.hasRunicHalo !== undefined ? Boolean(options.hasRunicHalo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, statueHeightRatio, hasChaosBraziers, hasRunicHalo, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_magma: {
            stone: '#363B47', plinth: '#4A505E', iron: '#2C313B', brass: '#C88E46',
            cloth: '#9E2A3B', glow: '#FF5E1A', gem: '#FF8A3D'
        },
        ashen_abyss: {
            stone: '#48505E', plinth: '#353B46', iron: '#262A34', brass: '#B2BECB',
            cloth: '#4C2B68', glow: '#FF3B6B', gem: '#E066FF'
        },
        brimstone_gold: {
            stone: '#3E3733', plinth: '#5C4F44', iron: '#302C2A', brass: '#D4A24C',
            cloth: '#235864', glow: '#00E5FF', gem: '#66F0FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
    const glowHex = resolveHex(accentColor, pal.glow);

    const H = S * statueHeightRatio;
    const L = strictLayout({
        S, H,
        plinthW: 4.5 * S, plinthH: 0.44 * S, plinthD: 4.3 * S,
        tier2W: 3.45 * S, tier2H: 0.64 * S, tier2D: 3.25 * S,
        pedestalTopY: (0.44 + 0.64 - 0.02) * S,
        legH: 1.55 * H, legW: 0.64 * S, legD: 0.66 * S, legSpreadX: 0.54 * S,
        hipH: 0.48 * H, hipW: 1.52 * S, hipD: 1.02 * S,
        torsoH: 1.72 * H, torsoW: 1.88 * S, torsoD: 1.18 * S,
        headH: 0.88 * H, headW: 0.74 * S, headD: 0.80 * S,
        rHalo: 1.55 * S, rOrb: 0.24 * S, rBrazier: 0.34 * S,
        hasChaosBraziers, hasRunicHalo
    });

    const matStone = makeMat('mat_titan_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matPlinth = makeMat('mat_titan_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matIron = makeMat('mat_titan_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_titan_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCloth = makeMat('mat_titan_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_titan_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matGem = makeMat('mat_titan_gem', 'glass_clear', {
        color: pal.gem, roughness: 0.10, metalness: 0.22,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_titan_stone) matByName.mat_titan_stone.color.set(p.stone);
        if (matByName.mat_titan_plinth) matByName.mat_titan_plinth.color.set(p.plinth);
        if (matByName.mat_titan_iron) matByName.mat_titan_iron.color.set(p.iron);
        if (matByName.mat_titan_brass) matByName.mat_titan_brass.color.set(p.brass);
        if (matByName.mat_titan_cloth) matByName.mat_titan_cloth.color.set(p.cloth);
        if (matByName.mat_titan_core) {
            matByName.mat_titan_core.color.set(g);
            setDayEmissive(matByName.mat_titan_core, g, 0.38);
            setNightEmissive(matByName.mat_titan_core, g, 1.65);
        }
        if (matByName.mat_titan_gem) {
            matByName.mat_titan_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_titan_gem, g, 0.22);
            setNightEmissive(matByName.mat_titan_gem, g, 1.15);
        }
    });

    // 1. Stepped Volcanic Plinth (zero Z-fighting with >= 14mm tier steps)
    const plinthBase = markNamedPart(makeMesh(
        'plinth_foundation',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.35, 0.96)),
        matPlinth
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthTier2 = markNamedPart(makeMesh(
        'plinth_altar_tier',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W, L.tier2H, L.tier2D, 0.10 * S, 2, 2.4, 0.92)),
        matStone
    ));
    plinthTier2.position.set(0, L.plinthH + L.tier2H * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthTier2);

    const plinthCornice = makeMesh(
        'plinth_brass_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W * 0.94 + 0.16 * S, 0.11 * S, L.tier2D * 0.94 + 0.16 * S, 0.03 * S, 2, 2.5)),
        matBrass
    );
    plinthCornice.position.set(0, L.pedestalTopY - 0.055 * S, 0);
    animGroup.add(plinthCornice);

    // Front altar steps (non-overlapping widths & heights)
    const stepConfigs = [
        [1.92 * S, 0.18 * S, 0.56 * S, 0.09 * S, L.plinthD * 0.5 + 0.12 * S],
        [1.64 * S, 0.18 * S, 0.44 * S, 0.27 * S, L.plinthD * 0.5 - 0.12 * S],
        [1.38 * S, 0.18 * S, 0.36 * S, 0.45 * S, L.tier2D * 0.5 + 0.10 * S]
    ];
    for (const [idx, [sw, sh, sd, sy, sz]] of stepConfigs.entries()) {
        const step = makeMesh(`plinth_front_step_${idx + 1}`, makeRoundedBox(sw, sh, sd, 0.03 * S, 1, 2.4), matPlinth);
        step.position.set(0, sy, sz);
        animGroup.add(step);
    }

    // Recessed front chaos rune tablet + 512px decal
    const runeTablet = markNamedPart(makeMesh(
        'plinth_rune_tablet',
        makeRecessedPanel(1.18 * S, 0.50 * S, 0.18 * S, 0.09 * S, 0.08 * S, 0.02 * S),
        matIron
    ));
    runeTablet.position.set(0, L.plinthH + L.tier2H * 0.52, L.tier2D * 0.5 + 0.02 * S);
    animGroup.add(runeTablet);

    const matChaosDecal = makeCanvasDecal('mat_chaos_star_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        const cx = w * 0.5, cy = h * 0.5, rOuter = Math.min(w, h) * 0.36, rRing = rOuter * 0.52;
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rRing, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        for (let k = 0; k < 8; k++) {
            const ang = (k * Math.PI) / 4;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang - 0.16) * (rRing * 0.72), cy + Math.sin(ang - 0.16) * (rRing * 0.72));
            ctx2d.lineTo(cx + Math.cos(ang) * rOuter, cy + Math.sin(ang) * rOuter);
            ctx2d.lineTo(cx + Math.cos(ang + 0.16) * (rRing * 0.72), cy + Math.sin(ang + 0.16) * (rRing * 0.72));
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rRing * 0.34, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 256, roughness: 0.32, metalness: 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('plinth_rune_glyph', runeTablet, matChaosDecal, [0.92 * S, 0.30 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.08 * S, surfaceOffset: 0.008 * S, parent: animGroup
    });

    // Rear plinth buttress & 4 corner obsidian bollards
    const rearButtress = makeMesh(
        'plinth_rear_buttress',
        bakeConvexEdgeHighlight(makeRoundedBox(1.25 * S, L.tier2H * 0.92, 0.52 * S, 0.06 * S, 2, 2.4, 0.78)),
        matPlinth
    );
    rearButtress.position.set(0, L.plinthH + L.tier2H * 0.44, -(L.tier2D * 0.5 + 0.12 * S));
    animGroup.add(rearButtress);

    const bollardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.10 * S, 0.22 * S, 0.68 * S, 6)));
    for (const [fx, fz, tag] of [[-0.84, -0.82, 'rb'], [0.84, -0.82, 'lb'], [-0.84, 0.84, 'rf'], [0.84, 0.84, 'lf']]) {
        const bol = makeMesh(`plinth_corner_spike_${tag}`, bollardGeo, matIron);
        placeOnPlinth(bol, plinthBase, { xRatio: fx, zRatio: fz, margin: 0.18 * S, embed: 0.04 * S });
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    // 2. Monumental Titan Lower Body (Feet, Armored Greaves, Knees, Pelvis & Tassets)
    const titanGroup = makeGroup('chaos_titan_body');
    animGroup.add(titanGroup);

    const footY = L.pedestalTopY;
    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW, L.legH, L.legD, 0.11 * S, 2, 2.45, 0.86));
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW * 1.18, 0.34 * S, L.legD * 1.48, 0.08 * S, 2, 2.4, 0.84));
    const kneeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.legW * 0.78, 0.42 * H, 0.26 * S, 0.06 * S, 1, 2.5, 0.76)));
    const shinTrimGeo = makeRoundedBox(L.legW * 1.08, 0.14 * S, L.legD * 1.08, 0.03 * S, 1, 2.5);

    for (const [sgn, side] of [[1, 'l'], [-1, 'r']]) {
        const lx = sgn * L.legSpreadX;
        const foot = markNamedPart(makeMesh(`titan_sabaton_${side}`, footGeo, matIron));
        foot.position.set(lx, footY + 0.14 * S, 0.14 * S);
        foot.rotation.y = sgn * 0.14;
        titanGroup.add(foot);

        const leg = markNamedPart(makeMesh(`titan_greave_${side}`, legGeo, matStone));
        leg.position.set(lx, footY + L.legH * 0.5 + 0.06 * S, 0);
        leg.rotation.z = -sgn * 0.04;
        titanGroup.add(leg);

        const knee = makeMesh(`titan_kneeguard_${side}`, kneeGeo, matBrass);
        knee.position.set(lx, footY + L.legH * 0.62, L.legD * 0.5 + 0.04 * S);
        knee.rotation.x = -0.12;
        titanGroup.add(knee);

        const cuff = makeMesh(`titan_ankle_trim_${side}`, shinTrimGeo, matBrass);
        cuff.position.set(lx, footY + 0.34 * S, 0.02 * S);
        titanGroup.add(cuff);
    }
    legGeo.dispose(); footGeo.dispose(); kneeGeo.dispose(); shinTrimGeo.dispose();

    const hipBaseY = footY + L.legH - 0.04 * S;
    const hips = markNamedPart(makeMesh(
        'titan_pelvis_block',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hipW, L.hipH, L.hipD, 0.10 * S, 2, 2.4, 1.06)),
        matStone
    ));
    hips.position.set(0, hipBaseY + L.hipH * 0.5, 0);
    titanGroup.add(hips);

    const belt = markNamedPart(makeMesh(
        'titan_warbelt',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hipW + 0.16 * S, 0.24 * S, L.hipD + 0.14 * S, 0.05 * S, 2, 2.5)),
        matIron
    ));
    belt.position.set(0, hipBaseY + L.hipH * 0.72, 0);
    titanGroup.add(belt);

    const buckle = makeMesh('titan_belt_buckle', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.34 * S, 0.16 * S, 0.04 * S, 1, 2.5)), matBrass);
    buckle.position.set(0, hipBaseY + L.hipH * 0.72, L.hipD * 0.5 + 0.08 * S);
    titanGroup.add(buckle);

    const tabardGeo = makeSubdividedSheet(0.68 * S, 1.05 * H, 0.07 * S, {
        segX: 5, segY: 8, topWidthRatio: 0.92, bottomWidthRatio: 1.18, curveZ: 0.12 * S, wrapCurvX: 0.35, pleatAmp: 0.025 * S, pleatCount: 3, centered: false
    });
    const tabard = markNamedPart(makeMesh('titan_loin_tabard', tabardGeo, matCloth));
    tabard.position.set(0, hipBaseY + L.hipH * 0.62, L.hipD * 0.5 + 0.06 * S);
    titanGroup.add(tabard);
    tabardGeo.dispose();

    const tassetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.68 * H, 0.14 * S, 0.04 * S, 1, 2.4, 0.84));
    for (const [sgn, side] of [[1, 'l'], [-1, 'r']]) {
        const tasset = makeMesh(`titan_hip_tasset_${side}`, tassetGeo, matIron);
        tasset.position.set(sgn * (L.hipW * 0.52 + 0.04 * S), hipBaseY + 0.14 * H, 0.08 * S);
        tasset.rotation.set(0.08, sgn * 0.32, -sgn * 0.18);
        titanGroup.add(tasset);
    }
    tassetGeo.dispose();

    // 3. Broad V-Tapered Torso, Layered Cuirass, Chaos Core & Dorsal Spine
    const torsoBaseY = hipBaseY + L.hipH - 0.08 * S;
    const torsoCenterY = torsoBaseY + L.torsoH * 0.5;
    const torsoTopY = torsoBaseY + L.torsoH;

    const torso = markNamedPart(makeMesh(
        'titan_torso_cuirass',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.86, L.torsoH, L.torsoD, 0.14 * S, 2, 2.45, 1.24)),
        matStone
    ));
    torso.position.set(0, torsoCenterY, 0);
    titanGroup.add(torso);

    // Front pectoral armor plates stepped proud + recessed glowing Chaos Core
    const pecGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.72 * H, 0.24 * S, 0.06 * S, 2, 2.45, 1.12));
    for (const [sgn, side] of [[1, 'l'], [-1, 'r']]) {
        const pec = makeMesh(`titan_pectoral_plate_${side}`, pecGeo, matIron);
        pec.position.set(sgn * 0.44 * S, torsoBaseY + L.torsoH * 0.66, L.torsoD * 0.52);
        pec.rotation.y = sgn * 0.16;
        titanGroup.add(pec);
    }
    pecGeo.dispose();

    const coreFrame = markNamedPart(makeMesh(
        'titan_chest_core_housing',
        makeRecessedPanel(0.54 * S, 0.54 * H, 0.22 * S, 0.09 * S, 0.10 * S, 0.03 * S),
        matBrass
    ));
    coreFrame.position.set(0, torsoBaseY + L.torsoH * 0.64, L.torsoD * 0.56 + 0.04 * S);
    titanGroup.add(coreFrame);

    const coreCrystalGeo = makeFaceted(new THREE.OctahedronGeometry(0.18 * S, 0));
    const coreCrystal = markNamedPart(makeMesh('titan_chaos_heart_core', coreCrystalGeo, matCore, false));
    coreCrystal.position.set(0, torsoBaseY + L.torsoH * 0.64, L.torsoD * 0.56 + 0.10 * S);
    coreCrystal.scale.set(0.92, 1.25, 0.72);
    titanGroup.add(coreCrystal);
    coreCrystalGeo.dispose();

    // Back dorsal vertebral ridges (back-3/4 silhouette detail)
    const spineGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.32 * S, 0.28 * H, 0.30 * S, 0.04 * S, 1, 2.5, 0.72)));
    for (let si = 0; si < 4; si++) {
        const spine = makeMesh(`titan_dorsal_ridge_${si + 1}`, spineGeo, matIron);
        spine.position.set(0, torsoBaseY + (0.24 + si * 0.20) * L.torsoH, -(L.torsoD * 0.54 + 0.04 * S));
        spine.rotation.x = -0.35;
        titanGroup.add(spine);
    }
    spineGeo.dispose();

    // Sculpted stone cape draped down the back
    const capeGeo = makeSubdividedSheet(1.72 * S, (L.torsoH + L.legH * 0.78), 0.09 * S, {
        segX: 7, segY: 10, topWidthRatio: 0.78, bottomWidthRatio: 1.22, curveZ: -0.32 * S, wrapCurvX: -0.28, pleatAmp: 0.045 * S, pleatCount: 4, centered: false
    });
    const cape = markNamedPart(makeMesh('titan_mantle_cape', capeGeo, matCloth));
    cape.position.set(0, torsoTopY - 0.10 * S, -(L.torsoD * 0.52 + 0.04 * S));
    titanGroup.add(cape);
    capeGeo.dispose();

    // 4. Oversized Asymmetric Pauldrons, Arms, Planted Chaos Greatsword & Caged Rift Orb
    const shoulderY = torsoTopY - 0.22 * H;
    const shoulderX = L.torsoW * 0.56 + 0.14 * S;

    const pauldronGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.92 * S, 0.86 * S, 0.16 * S, 0.65, 0.48, { segX: 8, segY: 6, oval: 0.22 }));
    for (const [sgn, side] of [[1, 'l'], [-1, 'r']]) {
        const pauldron = markNamedPart(makeMesh(`titan_pauldron_${side}`, pauldronGeo, matIron));
        pauldron.position.set(sgn * (shoulderX + 0.06 * S), shoulderY + 0.18 * S, 0.02 * S);
        pauldron.rotation.set(0.06, sgn * Math.PI * 0.5, -sgn * 0.34);
        titanGroup.add(pauldron);

        const pTrim = makeMesh(`titan_pauldron_trim_${side}`, makeRoundedBox(0.24 * S, 0.18 * S, 0.82 * S, 0.04 * S, 1, 2.5), matBrass);
        pTrim.position.set(sgn * (shoulderX + 0.12 * S), shoulderY + 0.36 * S, 0.02 * S);
        pTrim.rotation.z = -sgn * 0.28;
        titanGroup.add(pTrim);
    }
    pauldronGeo.dispose();

    // Hero Asymmetry: Left pauldron twin upward obsidian horns; Right pauldron iron boss & war chain
    const pHornGeo = makeTaperedTube([[0, 0, 0], [0.16 * S, 0.34 * S, 0.04 * S], [0.22 * S, 0.68 * S, -0.06 * S]], [0.11 * S, 0.07 * S, 0.02 * S], 10, 8);
    for (const [hi, dz] of [[1, 0.16 * S], [2, -0.18 * S]]) {
        const pHorn = makeMesh(`titan_pauldron_l_horn_${hi}`, pHornGeo, matStone);
        pHorn.position.set(shoulderX + 0.12 * S, shoulderY + 0.34 * S, dz);
        titanGroup.add(pHorn);
    }
    pHornGeo.dispose();

    const bossR = makeMesh('titan_pauldron_r_boss', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.22 * S, 0))), matBrass);
    bossR.position.set(-(shoulderX + 0.28 * S), shoulderY + 0.12 * S, 0.06 * S);
    titanGroup.add(bossR);

    // Right Arm (-X) gripping planted Chaos Greatsword
    const rShoulderPos = [-shoulderX, shoulderY - 0.04 * S, 0.04 * S];
    const rElbowPos = [-(shoulderX + 0.26 * S), shoulderY - 0.88 * H, 0.28 * S];
    const rHandPos = [-(shoulderX - 0.10 * S), shoulderY - 1.38 * H, 0.82 * S];

    makeStrutBetween('titan_upper_arm_r', rShoulderPos, rElbowPos, [0.28 * S, 0.23 * S], matStone, { parent: titanGroup, embed: 0.08 * S, radialSeg: 10 });
    makeStrutBetween('titan_forearm_r', rElbowPos, rHandPos, [0.24 * S, 0.22 * S], matIron, { parent: titanGroup, embed: 0.08 * S, radialSeg: 10 });
    const gauntletR = markNamedPart(makeMesh('titan_gauntlet_r', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.38 * S, 0.44 * S, 0.08 * S, 2, 2.4)), matBrass));
    gauntletR.position.set(rHandPos[0], rHandPos[1], rHandPos[2]);
    titanGroup.add(gauntletR);

    // Colossal Chaos Greatsword (tip planted solidly into plinth_altar_tier)
    const swordGroup = makeGroup('titan_chaos_greatsword');
    const swordTipY = L.pedestalTopY - 0.08 * S;
    const swordSpan = Math.max(1.8 * S, rHandPos[1] - swordTipY);
    const gripRes = buildSculptedWeaponGrip({ grip: matIron, metal: matBrass, gem: matCore }, {
        scale: 1.55 * S, length: 0.62 * S, radius: 0.075 * S, wrapStyle: 'leather_spiral', name: 'titan_sword_grip'
    });
    gripRes.group.position.set(0, 0.04 * S, 0);
    swordGroup.add(gripRes.group);

    const crossGuard = markNamedPart(makeMesh(
        'titan_sword_crossguard',
        bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.20 * S, 0.24 * S, 0.05 * S, 2, 2.45, 0.86)),
        matBrass
    ));
    crossGuard.position.set(0, -0.06 * S, 0);
    swordGroup.add(crossGuard);

    const bladeRes = buildHeroBlade({ blade: matIron, core: matCore, frame: matBrass, emissive: matCore }, {
        scale: 1.0, length: swordSpan + 0.14 * S, widthBase: 0.38 * S, widthShoulder: 0.28 * S, thickX: 0.10 * S, hasFuller: true, hasRunes: true, name: 'titan_sword_blade'
    });
    bladeRes.group.rotation.z = Math.PI;
    bladeRes.group.position.set(0, -0.10 * S, 0);
    swordGroup.add(bladeRes.group);

    swordGroup.position.set(rHandPos[0], rHandPos[1] - 0.04 * S, rHandPos[2]);
    swordGroup.rotation.y = -0.22;
    titanGroup.add(swordGroup);

    // Left Arm (+X) raised holding Caged Chaos Rift Orb
    const lShoulderPos = [shoulderX, shoulderY - 0.04 * S, 0.04 * S];
    const lElbowPos = [shoulderX + 0.34 * S, shoulderY - 0.72 * H, 0.22 * S];
    const lHandPos = [shoulderX + 0.18 * S, shoulderY - 0.38 * H, 0.92 * S];

    makeStrutBetween('titan_upper_arm_l', lShoulderPos, lElbowPos, [0.28 * S, 0.23 * S], matStone, { parent: titanGroup, embed: 0.08 * S, radialSeg: 10 });
    makeStrutBetween('titan_forearm_l', lElbowPos, lHandPos, [0.24 * S, 0.22 * S], matIron, { parent: titanGroup, embed: 0.08 * S, radialSeg: 10 });
    const gauntletL = markNamedPart(makeMesh('titan_gauntlet_l', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.34 * S, 0.44 * S, 0.08 * S, 2, 2.4)), matBrass));
    gauntletL.position.set(lHandPos[0], lHandPos[1], lHandPos[2]);
    titanGroup.add(gauntletL);

    const orbCenter = [lHandPos[0], lHandPos[1] + 0.44 * S, lHandPos[2] + 0.04 * S];
    makeStrutBetween('titan_orb_cradle_stem', [lHandPos[0], lHandPos[1] + 0.12 * S, lHandPos[2]], [orbCenter[0], orbCenter[1] - L.rOrb * 0.85, orbCenter[2]], [0.09 * S, 0.06 * S], matBrass, { parent: titanGroup, embed: 0.04 * S });
    const orbCageGeo = new THREE.TorusGeometry(L.rOrb * 1.24, 0.036 * S, 8, 20);
    const orbCage1 = makeMesh('titan_orb_cage_a', orbCageGeo, matIron);
    orbCage1.position.set(orbCenter[0], orbCenter[1], orbCenter[2]);
    orbCage1.rotation.set(0.42, 0.35, 0);
    const orbCage2 = makeMesh('titan_orb_cage_b', orbCageGeo, matBrass);
    orbCage2.position.set(orbCenter[0], orbCenter[1], orbCenter[2]);
    orbCage2.rotation.set(-0.42, -0.85, 0.55);
    titanGroup.add(orbCage1, orbCage2);
    orbCageGeo.dispose();

    const orbGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rOrb, 1));
    const chaosOrb = markNamedPart(makeMesh('titan_chaos_rift_orb', orbGeo, matGem, false));
    chaosOrb.position.set(orbCenter[0], orbCenter[1], orbCenter[2]);
    titanGroup.add(chaosOrb);
    orbGeo.dispose();

    // 5. Gorget, Horned Chaos Helm, Glowing Eyes & Asymmetric Horns
    const gorget = makeMesh('titan_gorget_collar', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.32 * S, 0.94 * S, 0.08 * S, 2, 2.45, 0.88)), matIron);
    gorget.position.set(0, torsoTopY + 0.04 * S, 0.02 * S);
    titanGroup.add(gorget);

    const headCenterY = torsoTopY + L.headH * 0.52 + 0.08 * S;
    const helm = markNamedPart(makeMesh(
        'titan_horned_helm',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.14 * S, 2, 2.45, 0.86)),
        matStone
    ));
    helm.position.set(0, headCenterY, 0.04 * S);
    titanGroup.add(helm);

    const visorMaskPts = [
        [-0.32 * S, -0.26 * H], [0.32 * S, -0.26 * H],
        [0.36 * S, 0.18 * H], [0, 0.30 * H], [-0.36 * S, 0.18 * H]
    ];
    const faceMask = markNamedPart(makeMesh(
        'titan_helm_faceplate',
        bakeConvexEdgeHighlight(makeBeveledExtrude(visorMaskPts, 0.16 * S, 0.03 * S, { axis: 'z', cornerRadius: 0.03 * S })),
        matIron
    ));
    faceMask.position.set(0, headCenterY - 0.04 * H, L.headD * 0.44 + 0.04 * S);
    titanGroup.add(faceMask);

    const eyeGeo = makeRoundedBox(0.16 * S, 0.07 * S, 0.06 * S, 0.02 * S, 1, 2.5);
    for (const [sgn, side] of [[1, 'l'], [-1, 'r']]) {
        const eye = makeMesh(`titan_eye_slit_${side}`, eyeGeo, matCore, false);
        eye.position.set(sgn * 0.16 * S, headCenterY + 0.06 * H, L.headD * 0.5 + 0.12 * S);
        eye.rotation.z = sgn * 0.18;
        titanGroup.add(eye);
    }
    eyeGeo.dispose();

    const crownCrest = makeMesh(
        'titan_crown_crest',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.44 * H, 0.86 * S, 0.03 * S, 1, 2.5, 0.72)),
        matBrass
    );
    crownCrest.position.set(0, headCenterY + L.headH * 0.5 + 0.08 * S, 0.02 * S);
    titanGroup.add(crownCrest);

    // Asymmetric Horns: Left intact sweeping grand horn; Right battle-cracked shorter horn with brass band
    const hornLGeo = makeTaperedTube([
        [L.headW * 0.36, headCenterY + L.headH * 0.24, 0.02 * S],
        [L.headW * 0.84, headCenterY + L.headH * 0.56, -0.06 * S],
        [L.headW * 0.96, headCenterY + L.headH * 1.12, 0.16 * S],
        [L.headW * 0.68, headCenterY + L.headH * 1.48, 0.38 * S]
    ], [0.15 * S, 0.11 * S, 0.07 * S, 0.02 * S], 14, 10);
    titanGroup.add(markNamedPart(makeMesh('titan_great_horn_l', hornLGeo, matStone)));
    hornLGeo.dispose();

    const hornRGeo = makeTaperedTube([
        [-L.headW * 0.36, headCenterY + L.headH * 0.24, 0.02 * S],
        [-L.headW * 0.80, headCenterY + L.headH * 0.52, -0.04 * S],
        [-L.headW * 0.88, headCenterY + L.headH * 0.88, 0.08 * S]
    ], [0.15 * S, 0.11 * S, 0.08 * S], 10, 10);
    titanGroup.add(markNamedPart(makeMesh('titan_cracked_horn_r', hornRGeo, matStone)));
    hornRGeo.dispose();

    const hornBand = makeMesh('titan_horn_repair_band', new THREE.TorusGeometry(0.115 * S, 0.028 * S, 8, 16), matBrass);
    hornBand.position.set(-L.headW * 0.72, headCenterY + L.headH * 0.46, -0.03 * S);
    hornBand.rotation.set(0.25, 0.5, 0.75);
    titanGroup.add(hornBand);

    // 6. Structure Knob A: Spiked Iron Runic Halo behind Shoulders
    const haloCenterY = torsoTopY + L.headH * 0.36;
    const haloZ = -(L.torsoD * 0.5 + 0.34 * S);
    if (hasRunicHalo) {
        const haloRingGeo = new THREE.TorusGeometry(L.rHalo, 0.085 * S, 10, 32);
        const haloRing = markNamedPart(makeMesh('titan_chaos_halo_ring', haloRingGeo, matIron));
        haloRing.position.set(0, haloCenterY, haloZ);
        animGroup.add(haloRing);
        haloRingGeo.dispose();

        // Twin heavy bridge struts anchoring halo to upper back torso
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `titan_halo_strut_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.42 * S, torsoTopY - 0.26 * H, -(L.torsoD * 0.44)],
                [sgn * (L.rHalo * 0.56), haloCenterY - L.rHalo * 0.52, haloZ],
                0.075 * S, matBrass, { parent: animGroup, embed: 0.05 * S }
            );
        }

        const rayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.68 * S, 0.10 * S, 0.03 * S, 1, 2.5, 0.24));
        const runeGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.11 * S, 0));
        for (let ri = 0; ri < 8; ri++) {
            const ang = (ri * Math.PI) / 4;
            const ray = makeMesh(`titan_halo_spike_${ri + 1}`, rayGeo, ri % 2 === 0 ? matBrass : matIron);
            const rDist = L.rHalo + 0.30 * S;
            ray.position.set(Math.sin(ang) * rDist, haloCenterY + Math.cos(ang) * rDist, haloZ);
            ray.rotation.z = -ang;
            animGroup.add(ray);

            if (ri % 2 === 0) {
                const gem = makeMesh(`titan_halo_rune_${ri / 2 + 1}`, runeGemGeo, matCore, false);
                gem.position.set(Math.sin(ang) * L.rHalo, haloCenterY + Math.cos(ang) * L.rHalo, haloZ + 0.06 * S);
                animGroup.add(gem);
            }
        }
        rayGeo.dispose();
        runeGemGeo.dispose();
    }

    // 7. Structure Knob B: Flanking Volcanic Braziers clamped inside Plinth Footprint
    if (hasChaosBraziers) {
        const bowlProfile = [
            [0, 0], [0.16 * S, 0], [0.18 * S, 0.28 * S],
            [L.rBrazier * 0.85, 0.46 * S], [L.rBrazier, 0.62 * S],
            [L.rBrazier * 0.86, 0.66 * S], [L.rBrazier * 0.72, 0.54 * S], [0, 0.50 * S]
        ];
        const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlProfile, 14));
        const emberGeo = makeSmoothBlob(L.rBrazier * 0.66, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 0.58, scaleZ: 1.0 });

        for (const [sgn, side] of [[1, 'l'], [-1, 'r']]) {
            const brazier = markNamedPart(makeMesh(`plinth_chaos_brazier_${side}`, bowlGeo, matIron));
            placeOnPlinth(brazier, plinthBase, { xRatio: sgn * 0.78, zRatio: 0.66, margin: 0.24 * S, embed: 0.04 * S });
            animGroup.add(brazier);

            const ember = makeMesh(`plinth_brazier_embers_${side}`, emberGeo, matCore, false);
            ember.position.set(brazier.position.x, brazier.position.y + 0.56 * S, brazier.position.z);
            animGroup.add(ember);

            makeStrutBetween(
                `plinth_brazier_chain_${side}`,
                [brazier.position.x, brazier.position.y + 0.48 * S, brazier.position.z],
                [sgn * (L.tier2W * 0.46), L.plinthH + L.tier2H * 0.78, L.tier2D * 0.46],
                0.028 * S, matBrass, { parent: animGroup, embed: 0.03 * S }
            );
        }
        bowlGeo.dispose();
        emberGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    const crownTopY = hasRunicHalo ? (haloCenterY + L.rHalo + 0.68 * S) : (headCenterY + L.headH * 1.52);
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.42 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, crownTopY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('vfx_emitter', animGroup, [orbCenter[0], orbCenter[1], orbCenter[2]], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addCollider({
        name: 'col_plinth_base', type: 'box', parentNode: animGroup,
        center: [0, L.pedestalTopY * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.pedestalTopY * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    addAutoCollider(titanGroup, { name: 'col_titan_statue', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}