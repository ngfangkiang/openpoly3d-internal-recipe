// Asset: golden_starite_crystal | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Shading: hybrid

export const meta = {
    id: 'golden_starite_crystal',
    name: 'Golden Starite Crystal',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'powerup_relic'],
    sceneTags: ['crystal', 'starite', 'golden', 'gem', 'relic', 'powerup', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crystalHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.26, max: 0.48, step: 0.02 },
        shardCount: { type: 'select', group: 'structure', default: '4', options: ['2', '4', '6'] },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Radiant Golden Starite', values: { rarity: 'legendary', accentColor: '', crystalHeight: 0.36, shardCount: '4', hasOrbitRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Raw Starite Shard', values: { rarity: 'rare', accentColor: '', crystalHeight: 0.28, shardCount: '2', hasOrbitRings: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Celestial Cluster', values: { rarity: 'legendary', accentColor: '', crystalHeight: 0.46, shardCount: '6', hasOrbitRings: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Astral Night Beacon', values: { rarity: 'epic', accentColor: '#FFCC33', crystalHeight: 0.38, shardCount: '4', hasOrbitRings: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Aether Crown Spire', values: { rarity: 'epic', accentColor: '#00E5FF', crystalHeight: 0.34, shardCount: '6', hasOrbitRings: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['golden_elixir_flask', 'astral_starite_pedestal', 'celestial_mana_orb', 'gilded_relic_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crystalHeight = clamp(options.crystalHeight, 0.26, 0.48, 0.36);
    const shardCount = pick(String(options.shardCount ?? '4'), ['2', '4', '6'], '4');
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, crystalHeight, shardCount, hasOrbitRings, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { crystal: '#F6C95E', core: '#FFF0A8', shard: '#E6A832', metal: '#B8C4D0', stone: '#4B5360', rune: '#FFE082' },
        epic: { crystal: '#FFD24C', core: '#FFE87C', shard: '#F0A92D', metal: '#D4A24C', stone: '#3F4452', rune: '#FFD54F' },
        legendary: { crystal: '#FFE066', core: '#FFF6B8', shard: '#F7B731', metal: '#E4B852', stone: '#383E4A', rune: '#FFEA88' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const coreHex = resolveHex(accentColor, pal.core);
    const crystalHex = resolveHex(accentColor, pal.crystal);
    const shardHex = resolveHex(accentColor, pal.shard);
    const runeHex = resolveHex(accentColor, pal.rune);

    const shardNum = Number(shardCount);
    const cH = crystalHeight * S;
    const plinthH = 0.056 * S;
    const stepH = 0.024 * S;
    const cradleTopY = plinthH + stepH + 0.036 * S;
    const crystalBotY = cradleTopY - 0.024 * S;
    const waistY = crystalBotY + cH * 0.34;
    const coreCenterY = crystalBotY + cH * 0.48;
    const rCrystal = 0.090 * S;
    const maxBodyOuterR = 0.148 * S;
    const rRing1 = maxBodyOuterR + 0.042 * S;
    const rRing2 = rRing1 + 0.026 * S;

    const L = strictLayout({
        S, cH, shardNum, plinthH, stepH, cradleTopY, crystalBotY, waistY, coreCenterY,
        rPlinth: 0.132 * S, rStep: 0.100 * S, rCradle: 0.072 * S,
        rCrystal, rCore: rCrystal * 0.62, rMedallion: 0.024 * S,
        maxBodyOuterR, rRing1, rRing2, rRingTube: 0.0065 * S, rBead: 0.013 * S
    });

    const matStone = makeMat('mat_starite_plinth', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matGold = makeMat('mat_starite_gold', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRingGold = makeMat('mat_starite_ring_gold', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'uniform'
    });
    const matCrystalOuter = makeMat('mat_starite_crystal_outer', 'glass_clear', {
        color: crystalHex, roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false, aoAxis: 'radial_y'
    });
    const matCoreInner = makeMat('mat_starite_core_inner', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.48,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.48,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matShard = makeMat('mat_starite_shard', 'primary_surface', {
        color: shardHex, roughness: 0.16, metalness: 0.24, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.60 : 0.16,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.16,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.60, nightUseAccent: true
    });
    const matDecalRune = makeCanvasDecal('mat_starite_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.45;
        ctx.fillStyle = '#2A2F3A';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = runeHex;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4 - Math.PI * 0.5;
            const r = i % 2 === 0 ? rad * 0.68 : rad * 0.24;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFDF0';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.30,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.25,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const cCol = rHex(applied.accentColor, p.crystal);
        const gCol = rHex(applied.accentColor, p.core);
        const sCol = rHex(applied.accentColor, p.shard);
        if (matByName.mat_starite_plinth) matByName.mat_starite_plinth.color.set(p.stone);
        if (matByName.mat_starite_gold) matByName.mat_starite_gold.color.set(p.metal);
        if (matByName.mat_starite_ring_gold) matByName.mat_starite_ring_gold.color.set(p.metal);
        if (matByName.mat_starite_crystal_outer) matByName.mat_starite_crystal_outer.color.set(cCol);
        if (matByName.mat_starite_core_inner) {
            matByName.mat_starite_core_inner.color.set(gCol);
            setDayEmissive(matByName.mat_starite_core_inner, gCol, 0.48);
            setNightEmissive(matByName.mat_starite_core_inner, gCol, 1.55);
        }
        if (matByName.mat_starite_shard) {
            matByName.mat_starite_shard.color.set(sCol);
            setDayEmissive(matByName.mat_starite_shard, gCol, 0.16);
            setNightEmissive(matByName.mat_starite_shard, gCol, 0.60);
        }
    });

    const evalCrystalOuterR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.crystalBotY) / L.cH));
        if (u <= 0.34) return L.rCrystal * (0.28 + 0.72 * (u / 0.34));
        if (u <= 0.72) return L.rCrystal * (1.0 - 0.22 * ((u - 0.34) / 0.38));
        return L.rCrystal * 0.78 * (1.0 - ((u - 0.72) / 0.28));
    };

    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth * 0.96, L.plinthH * 0.72],
        [L.rPlinth * 0.86, L.plinthH], [0, L.plinthH]
    ], 8)));
    const plinthBase = markNamedPart(makeMesh('plinth_stone_base', plinthGeo, matStone));
    animGroup.add(plinthBase);
    plinthGeo.dispose();

    const stepGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.plinthH - 0.008 * S], [L.rStep, L.plinthH - 0.008 * S],
        [L.rStep * 0.92, L.plinthH + L.stepH], [0, L.plinthH + L.stepH]
    ], 8)));
    animGroup.add(makeMesh('plinth_step_collar', stepGeo, matStone));
    stepGeo.dispose();

    const trimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinth * 0.90, 0.010 * S], [L.rPlinth * 1.03, 0.014 * S],
        [L.rPlinth * 1.03, 0.030 * S], [L.rPlinth * 0.90, 0.034 * S]
    ], 8));
    animGroup.add(makeMesh('plinth_brass_trim', trimGeo, matGold));
    trimGeo.dispose();

    const medPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        medPts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
    }
    const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.016 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
    const frontMedallion = makeMesh('plinth_front_medallion', medGeo, matGold);
    frontMedallion.position.set(0, L.plinthH * 0.52, L.rPlinth * 0.88);
    animGroup.add(frontMedallion);
    medGeo.dispose();

    mountSurfaceDecal('plinth_rune_decal', frontMedallion, matDecalRune, [L.rMedallion * 1.60, L.rMedallion * 1.60], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const rearClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.022 * S, 0.005 * S, 2, 2.3));
    const rearClasp = makeMesh('plinth_rear_clasp', rearClaspGeo, matGold);
    rearClasp.position.set(0, L.plinthH * 0.52, -L.rPlinth * 0.90);
    animGroup.add(rearClasp);
    rearClaspGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH + L.stepH - 0.010 * S], [L.rCradle * 0.86, L.plinthH + L.stepH - 0.010 * S],
        [L.rCradle * 1.08, L.cradleTopY - 0.008 * S], [L.rCradle * 0.94, L.cradleTopY],
        [L.rCradle * 0.52, L.cradleTopY - 0.016 * S], [0, L.cradleTopY - 0.018 * S]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('cradle_cup_base', cradleGeo, matGold)));
    cradleGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const clawPts = [];
        for (let k = 0; k <= 5; k++) {
            const t = k / 5;
            const y = L.plinthH + L.stepH + t * (L.waistY + 0.030 * S - (L.plinthH + L.stepH));
            const r = Math.max(evalCrystalOuterR(y), L.rCradle * 0.92) + 0.011 * S + Math.sin(t * Math.PI) * 0.006 * S;
            clawPts.push([c * r, y, s * r]);
        }
        const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube(clawPts, [0.011 * S, 0.010 * S, 0.008 * S, 0.006 * S, 0.004 * S], 10, 6, { profile: 'strap' }));
        animGroup.add(makeMesh(`cradle_claw_${i + 1}`, clawGeo, matGold));
        clawGeo.dispose();
    }

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const riv = makeMesh(`cradle_rivet_${i + 1}`, rivetGeo, matGold);
        riv.position.set(Math.cos(ang) * L.rCradle * 1.02, L.cradleTopY - 0.014 * S, Math.sin(ang) * L.rCradle * 1.02);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.80 }
    });

    const yBotLocal = L.crystalBotY - L.coreCenterY;
    const yWaistLocal = L.waistY - L.coreCenterY;
    const yShoulderLocal = (L.crystalBotY + L.cH * 0.72) - L.coreCenterY;
    const yTopLocal = (L.crystalBotY + L.cH) - L.coreCenterY;

    const coreInnerGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, yBotLocal + 0.022 * S],
        [L.rCore * 0.62, yBotLocal + 0.048 * S],
        [L.rCore, yWaistLocal],
        [L.rCore * 0.78, yShoulderLocal],
        [0, yTopLocal - 0.032 * S]
    ], 6)));
    corePivot.add(markNamedPart(makeMesh('starite_core_inner', coreInnerGeo, matCoreInner, false)));
    coreInnerGeo.dispose();

    const outerCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, yBotLocal],
        [L.rCrystal * 0.44, yBotLocal + L.cH * 0.12],
        [L.rCrystal, yWaistLocal],
        [L.rCrystal * 0.78, yShoulderLocal],
        [0, yTopLocal]
    ], 6)));
    corePivot.add(markNamedPart(makeMesh('starite_crystal_outer', outerCrystalGeo, matCrystalOuter, false)));
    outerCrystalGeo.dispose();

    const starPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        const r = i % 2 === 0 ? L.rCrystal * 1.24 : L.rCrystal * 0.86;
        starPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const waistStarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.018 * S, 0.004 * S, { axis: 'y', bevelSegments: 2 }));
    const waistStar = markNamedPart(makeMesh('starite_waist_star', waistStarGeo, matGold));
    waistStar.position.set(0, yWaistLocal, 0);
    corePivot.add(waistStar);
    waistStarGeo.dispose();

    const crownPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        const r = i % 2 === 0 ? 0.034 * S : 0.013 * S;
        crownPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const crownFinialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.010 * S, 0.0025 * S, { axis: 'z', bevelSegments: 1 }));
    const crownFinial = makeMesh('starite_crown_finial', crownFinialGeo, matGold);
    crownFinial.position.set(0, yTopLocal + 0.014 * S, 0);
    corePivot.add(crownFinial);
    crownFinialGeo.dispose();

    for (let i = 0; i < L.shardNum; i++) {
        const baseAng = (i / L.shardNum) * Math.PI * 2 + 0.35;
        const tiltRad = 0.42 + (i % 2) * 0.12 + (rand() - 0.5) * 0.06;
        const sLen = L.cH * (0.38 + (i % 2) * 0.10 + (rand() - 0.5) * 0.04);
        const rS = L.rCrystal * (0.30 + (i % 2) * 0.06);
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.022 * S], [rS * 0.72, 0.012 * S], [rS, sLen * 0.36],
            [rS * 0.76, sLen * 0.72], [0, sLen]
        ], 5)));
        const shardMesh = makeMesh(`starite_shard_${i + 1}`, shardGeo, matShard);
        const anchorR = L.rCrystal * 0.54;
        shardMesh.position.set(Math.cos(baseAng) * anchorR, yWaistLocal - 0.026 * S, Math.sin(baseAng) * anchorR);
        shardMesh.rotation.order = 'YXZ';
        shardMesh.rotation.set(0, -baseAng + Math.PI * 0.5, -tiltRad);
        corePivot.add(shardMesh);
        shardGeo.dispose();
    }

    if (hasOrbitRings) {
        const buildOrbitRingGeo = (rRing, rTube) => {
            const pts = [];
            for (let i = 0; i < 24; i++) {
                const a = (i / 24) * Math.PI * 2;
                pts.push([Math.cos(a) * rRing, 0, Math.sin(a) * rRing]);
            }
            return bakeConvexEdgeHighlight(makeTaperedTube(pts, rTube, 24, 6, { closed: true, profile: 'strap', aspect: 1.45 }));
        };

        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 18, spinAxis: 'y' }
        });
        const ring1Off = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.42, 0.20, 0.24], pos: [0, 0, 0] });
        const ring1Geo = buildOrbitRingGeo(L.rRing1, L.rRingTube);
        const ring1Mesh = markNamedPart(makeMesh('orbit_ring_outer', ring1Geo, matRingGold));
        ring1Mesh.userData.allowFloat = true;
        ring1Off.add(ring1Mesh);
        ring1Geo.dispose();

        const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBead, 0)));
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const bead = makeMesh(`orbit_ring_outer_node_${i + 1}`, beadGeo, i % 2 === 0 ? matCoreInner : matRingGold);
            bead.position.set(Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1);
            bead.userData.allowFloat = true;
            ring1Off.add(bead);
        }

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: -14, spinAxis: 'y' }
        });
        const ring2Off = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.46, -0.35, -0.22], pos: [0, 0, 0] });
        const ring2Geo = buildOrbitRingGeo(L.rRing2, L.rRingTube * 0.85);
        const ring2Mesh = markNamedPart(makeMesh('orbit_ring_inner', ring2Geo, matRingGold));
        ring2Mesh.userData.allowFloat = true;
        ring2Off.add(ring2Mesh);
        ring2Geo.dispose();

        for (let i = 0; i < 2; i++) {
            const a = i * Math.PI;
            const mote = makeMesh(`orbit_ring_inner_node_${i + 1}`, beadGeo, matCoreInner);
            mote.position.set(Math.cos(a) * L.rRing2, 0, Math.sin(a) * L.rRing2);
            mote.scale.setScalar(1.15);
            mote.userData.allowFloat = true;
            ring2Off.add(mote);
        }
        beadGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coreCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_starite_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });
    addAutoCollider(plinthBase, { name: 'col_starite_plinth', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}