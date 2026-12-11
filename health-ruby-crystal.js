// Asset: health_ruby_crystal | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase (core_pivot + ring_1_pivot)

export const meta = {
    id: 'health_ruby_crystal',
    name: 'Health Ruby Crystal',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'health_restore_relic'],
    sceneTags: ['health', 'ruby', 'crystal', 'gem', 'powerup', 'pickup', 'healing', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crystalHeight: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.42, step: 0.03 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        hasSideShards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Health Ruby',
            values: { rarity: 'legendary', accentColor: '', crystalHeight: 0.32, hasOrbitRing: true, hasSideShards: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minor Vitality Shard',
            values: { rarity: 'rare', accentColor: '', crystalHeight: 0.24, hasOrbitRing: false, hasSideShards: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Sovereign Heart Crystal',
            values: { rarity: 'legendary', accentColor: '', crystalHeight: 0.42, hasOrbitRing: true, hasSideShards: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Luminous Elixir Ruby',
            values: { rarity: 'epic', accentColor: '#FF2E63', crystalHeight: 0.35, hasOrbitRing: true, hasSideShards: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Caged Solitaire Gem',
            values: { rarity: 'epic', accentColor: '#E63946', crystalHeight: 0.30, hasOrbitRing: false, hasSideShards: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['mana_sapphire_crystal', 'stamina_emerald_prism', 'golden_health_potion', 'arcane_revive_ankh'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect,
        makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight,
        mountPivotAtLocal, makeOffsetGroup, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crystalHeight = clamp(options.crystalHeight, 0.24, 0.42, 0.32);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const hasSideShards = options.hasSideShards !== undefined ? Boolean(options.hasSideShards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, crystalHeight, hasOrbitRing, hasSideShards, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { ruby: '#D93848', core: '#FF5C77', metal: '#B8C4D0', stone: '#68707C', velvet: '#6B2435' },
        epic: { ruby: '#C92A42', core: '#FF3B6B', metal: '#D4A24C', stone: '#5A616E', velvet: '#5C1E33' },
        legendary: { ruby: '#B81D38', core: '#FF2E5B', metal: '#E4B44C', stone: '#4E5562', velvet: '#52182A' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const rubyHex = resolveHex(accentColor, pal.ruby);
    const coreHex = resolveHex(accentColor, pal.core);

    const plinthH = 0.088 * S;
    const crystalBaseY = plinthH + 0.012 * S;
    const crystalH = crystalHeight * S;
    const rCrystal = 0.092 * S;
    const L = strictLayout({
        S,
        plinthH,
        rPlinthBot: 0.132 * S,
        rPlinthTop: 0.106 * S,
        rCollar: 0.096 * S,
        crystalBaseY,
        crystalH,
        crystalGirdleY: crystalBaseY + crystalH * 0.40,
        crystalTopY: crystalBaseY + crystalH,
        coreCenterY: crystalBaseY + crystalH * 0.44,
        rCrystal,
        rCore: rCrystal * 0.46,
        rMedallion: 0.028 * S,
        rOrbitRing: 0.168 * S,
        hasOrbitRing,
        hasSideShards
    });

    const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_plinth_iron', 'metal_hardware', {
        color: '#3A414A',
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_relic_brass', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matVelvet = makeMat('mat_plinth_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.78,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matRubyOuter = makeMat('mat_ruby_outer', 'glass_clear', {
        color: rubyHex,
        roughness: 0.08,
        metalness: 0.14,
        hdrClearcoat: 1.0,
        hdrClearcoatRoughness: 0.06,
        transparent: true,
        opacity: 0.58,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matRubyCore = makeMat('mat_ruby_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matOrbitRing = makeMat('mat_orbit_ring', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matShardEmissive = makeMat('mat_ruby_shard_accent', 'emissive_core', {
        color: rubyHex,
        roughness: 0.14,
        metalness: 0.10,
        aoAxis: 'uniform',
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.15 : 0.22,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerMaterialEffect(matRubyCore, {
        pulseHz: roleProfile.materialEffects.pulseHz || 1.2,
        pulseAmpRange: [0.35, 1.45]
    });

    const matHealthDecal = makeCanvasDecal('decal_health_cross', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#52182A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E4B44C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFF6E5';
        const armW = w * 0.19;
        const armL = w * 0.52;
        ctx.fillRect(cx - armW * 0.5, cy - armL * 0.5, armW, armL);
        ctx.fillRect(cx - armL * 0.5, cy - armW * 0.5, armL, armW);

        ctx.fillStyle = '#FF3B6B';
        const inW = w * 0.10;
        const inL = w * 0.36;
        ctx.fillRect(cx - inW * 0.5, cy - inL * 0.5, inW, inL);
        ctx.fillRect(cx - inL * 0.5, cy - inW * 0.5, inL, inW);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.28,
        metalness: 0.12,
        dayEmissive: '#FF3B6B',
        dayEmissiveIntensity: 0.12,
        nightEmissive: '#FF3B6B',
        nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const rCol = rHex(applied.accentColor, p.ruby);
        const cCol = rHex(applied.accentColor, p.core);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
        if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.velvet);
        if (matByName.mat_relic_brass) matByName.mat_relic_brass.color.set(p.metal);
        if (matByName.mat_orbit_ring) matByName.mat_orbit_ring.color.set(p.metal);
        if (matByName.mat_ruby_outer) matByName.mat_ruby_outer.color.set(rCol);
        if (matByName.mat_ruby_core) {
            matByName.mat_ruby_core.color.set(cCol);
            setDayEmissive(matByName.mat_ruby_core, cCol, 0.42);
            setNightEmissive(matByName.mat_ruby_core, cCol, 1.55);
        }
        if (matByName.mat_ruby_shard_accent) {
            matByName.mat_ruby_shard_accent.color.set(rCol);
            setDayEmissive(matByName.mat_ruby_shard_accent, cCol, 0.22);
            setNightEmissive(matByName.mat_ruby_shard_accent, cCol, 1.15);
        }
        if (matByName.decal_health_cross) {
            setDayEmissive(matByName.decal_health_cross, cCol, 0.12);
            setNightEmissive(matByName.decal_health_cross, cCol, 0.65);
        }
    });

    const evalCrystalOuterR = (y) => {
        if (y <= L.crystalBaseY) return L.rCrystal * 0.54;
        if (y <= L.crystalGirdleY) {
            const u = (y - L.crystalBaseY) / Math.max(1e-4, L.crystalGirdleY - L.crystalBaseY);
            return L.rCrystal * (0.54 + 0.46 * u);
        }
        const u = Math.min(1, (y - L.crystalGirdleY) / Math.max(1e-4, L.crystalTopY - L.crystalGirdleY));
        return L.rCrystal * (1 - u);
    };

    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinthBot * 0.96, 0],
        [L.rPlinthBot, 0.022 * S],
        [L.rPlinthBot * 0.88, 0.032 * S],
        [L.rPlinthTop * 1.04, L.plinthH * 0.82],
        [L.rPlinthTop, L.plinthH],
        [0, L.plinthH]
    ], 8)), 0.12, 0.28);
    const plinthMesh = markNamedPart(makeMesh('plinth_stone_base', plinthGeo, matStone));
    plinthMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const ironRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinthBot * 1.04, 0],
        [L.rPlinthBot * 1.05, 0.016 * S],
        [L.rPlinthBot * 0.98, 0.022 * S],
        [0, 0.014 * S]
    ], 16));
    animGroup.add(makeMesh('plinth_iron_rim', ironRimGeo, matIron));
    ironRimGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.010 * S],
        [L.rCollar * 1.06, L.plinthH - 0.006 * S],
        [L.rCollar * 1.12, L.plinthH + 0.012 * S],
        [L.rCollar * 0.98, L.plinthH + 0.028 * S],
        [L.rCollar * 0.72, L.plinthH + 0.024 * S],
        [0, L.plinthH + 0.008 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('plinth_brass_collar', collarGeo, matBrass)));
    collarGeo.dispose();

    const velvetGeo = makeLatheProfile([
        [0, L.plinthH + 0.012 * S],
        [L.rCollar * 0.78, L.plinthH + 0.014 * S],
        [L.rCollar * 0.82, L.plinthH + 0.030 * S],
        [L.rCollar * 0.62, L.plinthH + 0.036 * S],
        [0, L.plinthH + 0.032 * S]
    ], 16);
    animGroup.add(makeMesh('plinth_velvet_pad', velvetGeo, matVelvet));
    velvetGeo.dispose();

    const medPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        medPts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
    }
    const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.016 * S, 0.0025 * S, { axis: 'z', bevelSegments: 2 }));
    const medMesh = markNamedPart(makeMesh('plinth_front_medallion', medGeo, matBrass));
    medMesh.position.set(0, L.plinthH * 0.56, L.rPlinthTop * 0.96);
    animGroup.add(medMesh);
    medGeo.dispose();

    const decalD = L.rMedallion * 1.66;
    mountSurfaceDecal('plinth_health_emblem_decal', medMesh, matHealthDecal, [decalD, decalD], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    const rearClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.018 * S, 0.005 * S, 2, 2.2));
    const rearClasp = makeMesh('plinth_rear_clasp', rearClaspGeo, matBrass);
    rearClasp.position.set(0, L.plinthH * 0.56, -L.rPlinthTop * 0.96);
    animGroup.add(rearClasp);
    rearClaspGeo.dispose();

    const lugPts = [
        [0, 0.012 * S, -0.018 * S],
        [0.014 * S, 0.010 * S, -0.012 * S],
        [0.018 * S, 0, 0],
        [0.014 * S, -0.010 * S, 0.012 * S],
        [0, -0.012 * S, 0.018 * S]
    ];
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const lugGeo = makeTaperedTube(lugPts.map(([x, y, z]) => [x * sgn, y, z]), 0.0055 * S, 10, 8, { profile: 'round' });
        const lug = makeMesh(`plinth_side_lug_${tag}`, lugGeo, matBrass);
        lug.position.set(sgn * (L.rPlinthTop * 0.94), L.plinthH * 0.54, 0);
        animGroup.add(lug);
        lugGeo.dispose();
    }

    const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const rStud = L.rPlinthTop * 1.04;
        const stud = makeMesh(`plinth_corner_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(a) * rStud, L.plinthH * 0.56, Math.sin(a) * rStud);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const tipBeadGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const prongPts = [];
        const yBot = L.plinthH + 0.006 * S;
        const yTop = L.crystalBaseY + L.crystalH * 0.56;
        for (let k = 0; k <= 6; k++) {
            const u = k / 6;
            const y = yBot + (yTop - yBot) * u;
            const r = evalCrystalOuterR(y) + 0.012 * S + Math.sin(u * Math.PI) * 0.005 * S;
            prongPts.push([c * r, y, s * r]);
        }
        const prongGeo = makeTaperedTube(prongPts, [0.0085 * S, 0.0075 * S, 0.0055 * S], 12, 6, { profile: 'strap' });
        animGroup.add(makeMesh(`crystal_prong_${i + 1}`, prongGeo, matBrass));
        prongGeo.dispose();

        const tipPt = prongPts[prongPts.length - 1];
        const tipBead = makeMesh(`crystal_prong_tip_${i + 1}`, tipBeadGeo, matBrass);
        tipBead.position.set(tipPt[0], tipPt[1], tipPt[2]);
        animGroup.add(tipBead);
    }
    tipBeadGeo.dispose();

    const outerCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.crystalBaseY - 0.008 * S],
        [L.rCrystal * 0.54, L.crystalBaseY],
        [L.rCrystal * 0.86, L.crystalBaseY + L.crystalH * 0.22],
        [L.rCrystal, L.crystalGirdleY],
        [L.rCrystal * 0.72, L.crystalBaseY + L.crystalH * 0.68],
        [L.rCrystal * 0.34, L.crystalBaseY + L.crystalH * 0.88],
        [0, L.crystalTopY]
    ], 6)), 0.18, 0.22);
    animGroup.add(markNamedPart(makeMesh('ruby_outer_crystal', outerCrystalGeo, matRubyOuter, false)));
    outerCrystalGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 1.1 }
    });

    const coreH = L.crystalH * 0.52;
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -coreH * 0.48],
        [L.rCore * 0.82, -coreH * 0.14],
        [L.rCore, coreH * 0.06],
        [L.rCore * 0.62, coreH * 0.36],
        [0, coreH * 0.56]
    ], 6)), 0.14, 0.22);
    corePivot.add(markNamedPart(makeMesh('ruby_heart_core', coreGeo, matRubyCore, false)));
    coreGeo.dispose();

    const innerBandGeo = makeLatheProfile([
        [0, -0.006 * S],
        [L.rCore * 1.14, -0.004 * S],
        [L.rCore * 1.14, 0.004 * S],
        [0, 0.006 * S]
    ], 12);
    corePivot.add(makeMesh('ruby_core_band', innerBandGeo, matBrass, false));
    innerBandGeo.dispose();

    const innerShardGeo = makeFaceted(makeLatheProfile([
        [0, -0.032 * S],
        [0.014 * S, 0],
        [0, 0.044 * S]
    ], 5));
    for (const [idx, sx, sz, rz] of [[1, 0.022, 0.010, -0.24], [2, -0.020, -0.012, 0.22]]) {
        const sh = makeMesh(`ruby_inner_shard_${idx}`, innerShardGeo, matRubyCore, false);
        sh.position.set(sx * S, -0.008 * S, sz * S);
        sh.rotation.set(0.12 * (idx === 1 ? 1 : -1), idx * 1.1, rz);
        corePivot.add(sh);
    }
    innerShardGeo.dispose();

    if (hasSideShards) {
        const shardConfigs = [
            { id: 1, ang: 0.14 * Math.PI, h: 0.115 * S, r: 0.026 * S, tilt: 0.34 },
            { id: 2, ang: 0.82 * Math.PI, h: 0.095 * S, r: 0.022 * S, tilt: 0.38 },
            { id: 3, ang: -0.62 * Math.PI, h: 0.105 * S, r: 0.024 * S, tilt: 0.36 }
        ];
        for (const sc of shardConfigs) {
            const c = Math.cos(sc.ang);
            const s = Math.sin(sc.ang);
            const baseR = L.rCollar * 0.80;
            const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, -0.014 * S],
                [sc.r * 0.72, 0],
                [sc.r, sc.h * 0.42],
                [sc.r * 0.65, sc.h * 0.76],
                [0, sc.h]
            ], 6)), 0.16, 0.22);
            const shardMesh = makeMesh(`ruby_flank_shard_${sc.id}`, shardGeo, matShardEmissive);
            shardMesh.position.set(c * baseR, L.plinthH + 0.016 * S, s * baseR);
            const jitter = (rand() - 0.5) * 0.05;
            shardMesh.rotation.set(s * (sc.tilt + jitter), sc.ang, -c * (sc.tilt + jitter));
            animGroup.add(shardMesh);
            shardGeo.dispose();

            const cuffGeo = makeLatheProfile([
                [0, -0.006 * S],
                [sc.r * 1.18, -0.004 * S],
                [sc.r * 1.12, 0.014 * S],
                [0, 0.012 * S]
            ], 8);
            const cuffMesh = makeMesh(`ruby_flank_cuff_${sc.id}`, cuffGeo, matBrass);
            cuffMesh.position.copy(shardMesh.position);
            cuffMesh.rotation.copy(shardMesh.rotation);
            animGroup.add(cuffMesh);
            cuffGeo.dispose();
        }
    }

    if (hasOrbitRing) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 20, spinAxis: 'y' }
        });
        const ringOffset = makeOffsetGroup(ring1Pivot, 'ring_1_tilt_offset', { rot: [0.34, 0, -0.20] });

        const ringPts = [];
        const ringSegs = 24;
        for (let i = 0; i < ringSegs; i++) {
            const a = (i / ringSegs) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rOrbitRing, 0, Math.sin(a) * L.rOrbitRing]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.0065 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0] });
        const ringMesh = markNamedPart(makeMesh('orbit_arcane_ring', ringGeo, matOrbitRing, false));
        ringMesh.userData.allowFloat = true;
        ringOffset.add(ringMesh);
        ringGeo.dispose();

        const nodeGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.018 * S],
            [0.011 * S, 0],
            [0, 0.018 * S]
        ], 4)), 0.14, 0.22);
        const nodeCapGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const nx = Math.cos(a) * L.rOrbitRing;
            const nz = Math.sin(a) * L.rOrbitRing;

            const gem = makeMesh(`orbit_rune_gem_${i + 1}`, nodeGemGeo, matShardEmissive, false);
            gem.position.set(nx, 0.022 * S, nz);
            gem.userData.allowFloat = true;
            ringOffset.add(gem);

            const cap = makeMesh(`orbit_ring_node_${i + 1}`, nodeCapGeo, matOrbitRing, false);
            cap.position.set(nx, 0, nz);
            cap.userData.allowFloat = true;
            ringOffset.add(cap);
        }
        nodeGemGeo.dispose();
        nodeCapGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coreCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_health_ruby_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}