// Asset: elemental_fire_crystal | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Shading: hybrid

export const meta = {
    id: 'elemental_fire_crystal',
    name: 'Elemental Fire Crystal',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'elemental_relic'],
    sceneTags: ['crystal', 'fire', 'elemental', 'gem', 'relic', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crystalHeight: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.04 },
        hasRunicCradle: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Blazing Relic',
            values: { rarity: 'epic', accentColor: '', crystalHeight: 0.44, hasRunicCradle: true, hasOrbitRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Raw Ember Shard',
            values: { rarity: 'rare', accentColor: '', crystalHeight: 0.34, hasRunicCradle: false, hasOrbitRing: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Solar Sovereign Crystal',
            values: { rarity: 'legendary', accentColor: '', crystalHeight: 0.56, hasRunicCradle: true, hasOrbitRing: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Ignited Night Core',
            values: { rarity: 'epic', accentColor: '#FF6A00', crystalHeight: 0.48, hasRunicCradle: true, hasOrbitRing: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Caged Crimson Spire',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', crystalHeight: 0.48, hasRunicCradle: true, hasOrbitRing: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['elemental_ice_crystal', 'elemental_lightning_crystal', 'elemental_nature_crystal', 'arcane_rune_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crystalHeight = clamp(options.crystalHeight, 0.34, 0.56, 0.44);
    const hasRunicCradle = options.hasRunicCradle !== undefined ? Boolean(options.hasRunicCradle) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, crystalHeight, hasRunicCradle, hasOrbitRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { core: '#FF8C1A', outer: '#FF5E2B', shard: '#D9431E', metal: '#B8844A', stone: '#3E424B' },
        epic: { core: '#FF9E2C', outer: '#FF451C', shard: '#C92A2A', metal: '#D4A24C', stone: '#32363E' },
        legendary: { core: '#FFD147', outer: '#FF3B3B', shard: '#A81C2E', metal: '#E6B84C', stone: '#282B33' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const plinthH = 0.086 * S;
    const crystalH = crystalHeight * S;
    const rCrystal = 0.088 * S;
    const rPlinthBase = 0.146 * S;
    const rPlinthTop = 0.114 * S;
    const crystalBaseY = plinthH - 0.016 * S;
    const coreCenterY = crystalBaseY + crystalH * 0.48;
    const maxBodyOuterR = Math.max(rPlinthBase, rCrystal + 0.068 * S);

    const L = strictLayout({
        S,
        plinthH,
        crystalH,
        rCrystal,
        rPlinthBase,
        rPlinthTop,
        rMedallion: 0.030 * S,
        crystalBaseY,
        coreCenterY,
        maxBodyOuterR,
        rRing1: maxBodyOuterR + 0.048 * S,
        rRing2: maxBodyOuterR + 0.034 * S,
        hasRunicCradle,
        hasOrbitRing
    });

    const matStone = makeMat('mat_volcanic_base', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matMetal = makeMat('mat_filigree_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRing = makeMat('mat_orbit_ring', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matShard = makeMat('mat_crystal_shard', 'primary_surface', {
        color: pal.shard, roughness: 0.16, metalness: 0.18,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.42 : 0.12,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.12,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });
    const matOuter = makeMat('mat_crystal_outer', 'glass_clear', {
        color: pal.outer, roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_magma_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.05,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_fire_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#252830';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.58);
        ctx.lineTo(cx + r * 0.48, cy + r * 0.36);
        ctx.lineTo(cx - r * 0.48, cy + r * 0.36);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.34);
        ctx.quadraticCurveTo(cx + r * 0.24, cy + r * 0.04, cx, cy + r * 0.26);
        ctx.quadraticCurveTo(cx - r * 0.24, cy + r * 0.04, cx, cy - r * 0.34);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.18,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.65 : 0.15,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.15,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_volcanic_base) matByName.mat_volcanic_base.color.set(p.stone);
        if (matByName.mat_filigree_metal) matByName.mat_filigree_metal.color.set(p.metal);
        if (matByName.mat_orbit_ring) matByName.mat_orbit_ring.color.set(p.metal);
        if (matByName.mat_crystal_outer) matByName.mat_crystal_outer.color.set(p.outer);
        if (matByName.mat_crystal_shard) {
            matByName.mat_crystal_shard.color.set(p.shard);
            setDayEmissive(matByName.mat_crystal_shard, g, 0.12);
            setNightEmissive(matByName.mat_crystal_shard, g, 0.42);
        }
        if (matByName.mat_magma_core) {
            matByName.mat_magma_core.color.set(g);
            setDayEmissive(matByName.mat_magma_core, g, 0.42);
            setNightEmissive(matByName.mat_magma_core, g, 1.45);
        }
        if (matByName.mat_fire_rune_decal) {
            setDayEmissive(matByName.mat_fire_rune_decal, g, 0.15);
            setNightEmissive(matByName.mat_fire_rune_decal, g, 0.65);
        }
    });

    const crystalStops = [
        [0.00, L.rCrystal * 0.56],
        [0.10, L.rCrystal * 0.72],
        [0.34, L.rCrystal * 1.00],
        [0.68, L.rCrystal * 0.86],
        [0.88, L.rCrystal * 0.40],
        [1.00, 0]
    ];
    const evalCrystalOuterR = (yWorld) => {
        const u = Math.max(0, Math.min(1, (yWorld - L.crystalBaseY) / L.crystalH));
        for (let i = 0; i < crystalStops.length - 1; i++) {
            const [u0, r0] = crystalStops[i];
            const [u1, r1] = crystalStops[i + 1];
            if (u >= u0 && u <= u1) {
                const t = (u - u0) / Math.max(1e-5, u1 - u0);
                return r0 + (r1 - r0) * t;
            }
        }
        return 0;
    };

    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rPlinthBase, 0], [L.rPlinthBase * 0.96, L.plinthH * 0.58],
        [L.rPlinthTop, L.plinthH * 0.78], [L.rPlinthTop * 0.94, L.plinthH], [0, L.plinthH]
    ], 8)));
    animGroup.add(markNamedPart(makeMesh('plinth_basalt_base', plinthGeo, matStone)));
    plinthGeo.dispose();

    const tierGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.plinthH - 0.008 * S], [L.rPlinthTop * 0.82, L.plinthH - 0.008 * S],
        [L.rPlinthTop * 0.72, L.plinthH + 0.018 * S], [0, L.plinthH + 0.018 * S]
    ], 8)));
    animGroup.add(markNamedPart(makeMesh('plinth_upper_tier', tierGeo, matStone)));
    tierGeo.dispose();

    const magmaGeo = makeLatheProfile([
        [L.rPlinthTop * 0.68, L.plinthH + 0.002 * S], [L.rPlinthTop * 0.86, L.plinthH + 0.004 * S],
        [L.rPlinthTop * 0.84, L.plinthH + 0.014 * S], [L.rPlinthTop * 0.68, L.plinthH + 0.014 * S]
    ], 8);
    animGroup.add(markNamedPart(makeMesh('plinth_magma_ring', magmaGeo, matCore, false)));
    magmaGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const rRock = 0.044 * S * (0.92 + rand() * 0.16);
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRock, {
            wSeg: 7, hSeg: 5, amp: 0.18, freq: 2.2, scaleX: 1.12, scaleY: 0.78, scaleZ: 0.96, seed: 41 + i * 17
        })));
        const rock = makeMesh(`plinth_rock_buttress_${i + 1}`, rockGeo, matStone);
        rock.position.set(Math.cos(ang) * (L.rPlinthBase * 0.82), rRock * 0.56, Math.sin(ang) * (L.rPlinthBase * 0.82));
        rock.rotation.set((rand() - 0.5) * 0.12, ang + 0.35, (rand() - 0.5) * 0.12);
        animGroup.add(rock);
        rockGeo.dispose();
    }

    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rMedallion * 1.12, 0], [L.rMedallion * 1.06, 0.012 * S],
        [L.rMedallion * 0.96, 0.018 * S], [0, 0.018 * S]
    ], 12));
    for (const [tag, sgn, face] of [['front', 1, '+z'], ['back', -1, '-z']]) {
        const boss = makeMesh(`plinth_medallion_${tag}`, medGeo, matStone);
        boss.position.set(0, L.plinthH * 0.46, sgn * (L.rPlinthBase * 0.86));
        boss.rotation.x = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        animGroup.add(boss);
        mountSurfaceDecal(`decal_fire_rune_${tag}`, boss, matRuneDecal, [L.rMedallion * 1.66, L.rMedallion * 1.66], {
            face, shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }
    medGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.80 }
    });

    const relBaseY = L.crystalBaseY - L.coreCenterY;
    const outerCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, relBaseY],
        [L.rCrystal * 0.56, relBaseY],
        [L.rCrystal * 0.72, relBaseY + L.crystalH * 0.10],
        [L.rCrystal * 1.00, relBaseY + L.crystalH * 0.34],
        [L.rCrystal * 0.86, relBaseY + L.crystalH * 0.68],
        [L.rCrystal * 0.40, relBaseY + L.crystalH * 0.88],
        [0, relBaseY + L.crystalH]
    ], 6)));
    corePivot.add(markNamedPart(makeMesh('crystal_hero_outer', outerCrystalGeo, matOuter, false)));
    outerCrystalGeo.dispose();

    const innerCoreGeo = makeFaceted(makeLatheProfile([
        [0, relBaseY + L.crystalH * 0.10],
        [L.rCrystal * 0.44, relBaseY + L.crystalH * 0.22],
        [L.rCrystal * 0.62, relBaseY + L.crystalH * 0.42],
        [L.rCrystal * 0.48, relBaseY + L.crystalH * 0.68],
        [0, relBaseY + L.crystalH * 0.86]
    ], 6));
    corePivot.add(markNamedPart(makeMesh('crystal_inner_core', innerCoreGeo, matCore, false)));
    innerCoreGeo.dispose();

    const emberGeo = makeFaceted(makeLatheProfile([
        [0, -0.028 * S], [0.016 * S, 0], [0, 0.032 * S]
    ], 5));
    for (const [idx, ex, ey, ez, sc] of [
        [1, 0.022, 0.04, 0.018, 1.0],
        [2, -0.024, -0.03, 0.014, 0.85],
        [3, 0.008, 0.08, -0.022, 0.78]
    ]) {
        const ember = makeMesh(`crystal_ember_facet_${idx}`, emberGeo, matCore, false);
        ember.position.set(ex * S, ey * S, ez * S);
        ember.rotation.set(idx * 0.5, idx * 1.1, idx * 0.3);
        ember.scale.setScalar(sc);
        corePivot.add(ember);
    }
    emberGeo.dispose();

    const spireSpecs = [
        [0.42, 0.52, 0.38, 0.32],
        [1.72, 0.44, 0.34, 0.28],
        [2.78, 0.56, 0.40, 0.34],
        [3.92, 0.48, 0.35, 0.30],
        [5.24, 0.40, 0.32, 0.26]
    ];
    for (let i = 0; i < spireSpecs.length; i++) {
        const [ang, hMul, rMul, tilt] = spireSpecs[i];
        const sH = L.crystalH * hMul;
        const rSpire = L.rCrystal * rMul;
        const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [rSpire * 0.78, 0], [rSpire, sH * 0.36],
            [rSpire * 0.74, sH * 0.74], [0, sH]
        ], 6)));
        const spire = makeMesh(`crystal_spire_${i + 1}`, spireGeo, matShard);
        const rAnchor = L.rPlinthTop * 0.46;
        spire.position.set(Math.cos(ang) * rAnchor, L.plinthH - 0.012 * S, Math.sin(ang) * rAnchor);
        spire.rotation.order = 'YXZ';
        spire.rotation.y = -ang + Math.PI * 0.5;
        spire.rotation.x = tilt + (rand() - 0.5) * 0.05;
        animGroup.add(spire);
        spireGeo.dispose();
    }

    if (L.hasRunicCradle) {
        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rPlinthTop * 0.90, L.plinthH * 0.68],
            [L.rPlinthTop * 1.09, L.plinthH * 0.72],
            [L.rPlinthTop * 1.08, L.plinthH * 0.96],
            [L.rPlinthTop * 0.88, L.plinthH * 0.98]
        ], 16));
        animGroup.add(markNamedPart(makeMesh('cradle_base_collar', collarGeo, matMetal)));
        collarGeo.dispose();

        const waistY = L.crystalBaseY + L.crystalH * 0.30;
        const rWaist = evalCrystalOuterR(waistY) + 0.010 * S;
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rWaist, waistY - 0.010 * S],
            [rWaist + 0.012 * S, waistY - 0.008 * S],
            [rWaist + 0.012 * S, waistY + 0.008 * S],
            [rWaist, waistY + 0.010 * S]
        ], 12));
        animGroup.add(markNamedPart(makeMesh('cradle_waist_band', bandGeo, matMetal)));
        bandGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        const finialGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.012 * S, 0.008 * S], [0.008 * S, 0.026 * S], [0, 0.042 * S]
        ], 5)));

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const clawPts = [];
            const yBot = L.plinthH * 0.76;
            const yTop = L.crystalBaseY + L.crystalH * 0.56;
            for (let k = 0; k <= 6; k++) {
                const t = k / 6;
                const y = yBot + (yTop - yBot) * t;
                const baseR = t < 0.25 ? L.rPlinthTop * 1.05 : evalCrystalOuterR(y);
                const r = Math.max(baseR, evalCrystalOuterR(y)) + 0.013 * S + Math.sin(t * Math.PI) * 0.010 * S;
                clawPts.push([c * r, y, s * r]);
            }
            const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube(clawPts, [0.012 * S, 0.010 * S, 0.008 * S, 0.004 * S], 12, 6, { profile: 'strap' }));
            animGroup.add(makeMesh(`cradle_containment_claw_${i + 1}`, clawGeo, matMetal));
            clawGeo.dispose();

            const rivet = makeMesh(`cradle_collar_rivet_${i + 1}`, rivetGeo, matMetal);
            rivet.position.set(c * L.rPlinthTop * 1.09, L.plinthH * 0.84, s * L.rPlinthTop * 1.09);
            animGroup.add(rivet);

            const finial = makeMesh(`cradle_waist_finial_${i + 1}`, finialGeo, matMetal);
            finial.position.set(c * (rWaist + 0.007 * S), waistY + 0.006 * S, s * (rWaist + 0.007 * S));
            finial.rotation.y = -ang;
            animGroup.add(finial);
        }
        rivetGeo.dispose();
        finialGeo.dispose();
    }

    if (L.hasOrbitRing) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 18, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.34, 0, -0.22] });

        const ring1Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRing1, -0.009 * S],
            [L.rRing1 + 0.016 * S, -0.006 * S],
            [L.rRing1 + 0.016 * S, 0.006 * S],
            [L.rRing1, 0.009 * S],
            [L.rRing1, -0.009 * S]
        ], 24));
        const ring1Mesh = markNamedPart(makeMesh('orbit_runic_ring', ring1Geo, matRing));
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.016 * S], [0.014 * S, 0], [0, 0.016 * S]
        ], 6)));
        const moteGeo = makeFaceted(makeLatheProfile([
            [0, -0.020 * S], [0.010 * S, 0], [0, 0.024 * S]
        ], 5));

        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const node = makeMesh(`orbit_ring_node_${i + 1}`, nodeGeo, matRing);
            node.position.set(Math.cos(ang) * (L.rRing1 + 0.012 * S), 0, Math.sin(ang) * (L.rRing1 + 0.012 * S));
            node.userData.allowFloat = true;
            ring1Offset.add(node);

            const mAng = ang + Math.PI * 0.25;
            const mote = makeMesh(`orbit_ember_shard_${i + 1}`, moteGeo, matCore, false);
            mote.position.set(Math.cos(mAng) * (L.rRing1 + 0.024 * S), (i % 2 === 0 ? 1 : -1) * 0.022 * S, Math.sin(mAng) * (L.rRing1 + 0.024 * S));
            mote.rotation.set(0.3, mAng, 0.4);
            mote.userData.allowFloat = true;
            ring1Offset.add(mote);
        }
        nodeGeo.dispose();
        moteGeo.dispose();

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -24, spinAxis: 'y' }
        });
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.28, 0, 0.26] });

        const ring2Geo = makeLatheProfile([
            [L.rRing2, -0.004 * S],
            [L.rRing2 + 0.008 * S, 0],
            [L.rRing2, 0.004 * S],
            [L.rRing2, -0.004 * S]
        ], 20);
        const ring2Mesh = markNamedPart(makeMesh('orbit_ember_halo', ring2Geo, matCore, false));
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coreCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_fire_crystal_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}