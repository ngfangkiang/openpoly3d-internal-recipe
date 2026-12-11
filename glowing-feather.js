// Asset: glowing_feather | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi glowing phoenix/aether feather relic with grounded rune plinth, layered plume barbs, ocellus gem core, and optional orbiting halo ring.

export const meta = {
    id: 'glowing_feather',
    name: 'Glowing Feather',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'powerup_relic', 'revive_charm'],
    sceneTags: ['feather', 'glowing', 'phoenix', 'plume', 'relic', 'powerup', 'pickup', 'magic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumeLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.62, step: 0.04 },
        hasHaloRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Phoenix Plume', values: { rarity: 'legendary', accentColor: '', plumeLength: 0.48, hasHaloRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Aether Down Charm', values: { rarity: 'rare', accentColor: '', plumeLength: 0.36, hasHaloRings: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Seraph Feather', values: { rarity: 'legendary', accentColor: '', plumeLength: 0.60, hasHaloRings: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Luminous Astral Plume', values: { rarity: 'epic', accentColor: '#00E5FF', plumeLength: 0.50, hasHaloRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Ember Quill', values: { rarity: 'epic', accentColor: '#FF3B6B', plumeLength: 0.44, hasHaloRings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['phoenix_revive_orb', 'celestial_wing_crest', 'aether_mana_crystal', 'radiant_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFeatherGeo, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumeLength = clamp(options.plumeLength, 0.36, 0.62, 0.48);
    const hasHaloRings = options.hasHaloRings !== undefined ? Boolean(options.hasHaloRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, plumeLength, hasHaloRings, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: {
            plume: '#EAF6FF',
            barb: '#5BA4E6',
            down: '#CFE8FA',
            rachis: '#F4F9FF',
            metal: '#A6B8CC',
            stone: '#4B5564',
            glow: '#00E5FF'
        },
        epic: {
            plume: '#F6EEFF',
            barb: '#8B5CF6',
            down: '#E2D0FA',
            rachis: '#FAF5FF',
            metal: '#D4A24C',
            stone: '#4F495E',
            glow: '#C77DFF'
        },
        legendary: {
            plume: '#FFF5E0',
            barb: '#E05A3A',
            down: '#FDE0A8',
            rachis: '#FFF9EC',
            metal: '#E2B14C',
            stone: '#524B4A',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hasHaloRings,
        plinthH: 0.068 * S,
        rPlinthBot: 0.125 * S,
        rPlinthTop: 0.098 * S,
        ferruleH: 0.072 * S,
        rFerrule: 0.032 * S,
        coreY: 0.118 * S,
        vaneLen: plumeLength * S,
        vaneW: plumeLength * 0.38 * S,
        vaneThick: 0.022 * S,
        rRachisBase: 0.0145 * S,
        rRachisTip: 0.0042 * S,
        rGem: 0.024 * S,
        rMedallion: 0.024 * S,
        rHalo: Math.max(plumeLength * 0.38 * 0.56, 0.115) * S + 0.055 * S,
        rMote: 0.011 * S,
        totalH: (0.118 + plumeLength) * S
    });

    const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matMetal = makeMat('mat_relic_brass', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matPlume = makeMat('mat_feather_plume', 'primary_surface', {
        color: pal.plume,
        roughness: 0.54,
        metalness: 0.04,
        aoMode: 'warm',
        aoBottom: 0.86,
        aoTop: 1.04
    });
    const matBarb = makeMat('mat_feather_barb', 'secondary_trim', {
        color: pal.barb,
        roughness: 0.46,
        metalness: 0.06,
        aoMode: 'warm'
    });
    const matDown = makeMat('mat_feather_down', 'cloth_accent', {
        color: pal.down,
        roughness: 0.72,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matRachis = makeMat('mat_feather_rachis', 'organic_skin', {
        color: pal.rachis,
        roughness: 0.42,
        metalness: 0.05,
        aoMode: 'warm'
    });
    const matCoreGlow = makeMat('mat_feather_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.14,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.48,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true,
        aoAxis: 'uniform'
    });

    const matPlinthDecal = makeCanvasDecal('decal_plinth_seal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#2B262C';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E8C068';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFE08A';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.58);
        ctx.quadraticCurveTo(cx + r * 0.34, cy - r * 0.10, cx, cy + r * 0.58);
        ctx.quadraticCurveTo(cx - r * 0.34, cy - r * 0.10, cx, cy - r * 0.58);
        ctx.fill();

        ctx.strokeStyle = '#3B2818';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.46);
        ctx.lineTo(cx, cy + r * 0.48);
        ctx.stroke();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
        if (matByName.mat_relic_brass) matByName.mat_relic_brass.color.set(p.metal);
        if (matByName.mat_feather_plume) matByName.mat_feather_plume.color.set(p.plume);
        if (matByName.mat_feather_barb) matByName.mat_feather_barb.color.set(p.barb);
        if (matByName.mat_feather_down) matByName.mat_feather_down.color.set(p.down);
        if (matByName.mat_feather_rachis) matByName.mat_feather_rachis.color.set(p.rachis);
        if (matByName.mat_feather_glow) {
            matByName.mat_feather_glow.color.set(g);
            setDayEmissive(matByName.mat_feather_glow, g, 0.48);
            setNightEmissive(matByName.mat_feather_glow, g, 1.55);
        }
    });

    // ---- Grounded Relic Plinth & Quill Ferrule ----
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot * 1.03, L.plinthH * 0.28],
        [L.rPlinthTop * 1.04, L.plinthH * 0.72],
        [L.rPlinthTop * 0.92, L.plinthH],
        [0, L.plinthH]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('feather_plinth_base', plinthGeo, matStone)));
    plinthGeo.dispose();

    const plinthRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH * 0.62],
        [L.rPlinthTop * 1.08, L.plinthH * 0.66],
        [L.rPlinthTop * 1.08, L.plinthH * 0.84],
        [L.rPlinthTop * 0.86, L.plinthH + 0.008 * S],
        [0, L.plinthH + 0.008 * S]
    ], 12));
    animGroup.add(makeMesh('feather_plinth_rim', plinthRimGeo, matMetal));
    plinthRimGeo.dispose();

    const medallionGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.rMedallion * 2.1, L.rMedallion * 2.1, 0.018 * S, 0.006 * S, 2, 2.5
    ));
    const medallionMesh = makeMesh('feather_plinth_medallion', medallionGeo, matMetal);
    medallionMesh.position.set(0, L.plinthH * 0.48, L.rPlinthBot * 0.96);
    animGroup.add(medallionMesh);
    medallionGeo.dispose();

    mountSurfaceDecal('feather_plinth_decal', medallionMesh, matPlinthDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.008 * S],
        [L.rFerrule * 1.48, L.plinthH - 0.008 * S],
        [L.rFerrule * 1.24, L.plinthH + L.ferruleH * 0.36],
        [L.rFerrule * 0.96, L.plinthH + L.ferruleH * 0.72],
        [L.rFerrule * 1.22, L.plinthH + L.ferruleH],
        [0, L.plinthH + L.ferruleH]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('feather_quill_ferrule', ferruleGeo, matMetal)));
    ferruleGeo.dispose();

    const ferruleCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH + L.ferruleH * 0.42],
        [L.rFerrule * 1.38, L.plinthH + L.ferruleH * 0.46],
        [L.rFerrule * 1.38, L.plinthH + L.ferruleH * 0.62],
        [0, L.plinthH + L.ferruleH * 0.66]
    ], 14));
    animGroup.add(makeMesh('feather_ferrule_collar', ferruleCollarGeo, matMetal));
    ferruleCollarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const rivet = makeMesh(`feather_ferrule_rivet_${i + 1}`, rivetGeo, matMetal);
        rivet.position.set(
            Math.cos(ang) * L.rFerrule * 1.34,
            L.plinthH + L.ferruleH * 0.54,
            Math.sin(ang) * L.rFerrule * 1.34
        );
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    // ---- Articulated Feather Energy Core Pivot ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-180, 180], z: [-12, 12] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 0.85, swayAmpDeg: 3.5, swayHz: 0.6 }
    });
    const coreOffset = makeOffsetGroup(corePivot, 'core_offset', [0.04, 0, -0.05]);

    const evalSpine = (t) => [
        Math.sin(t * Math.PI * 1.15) * 0.022 * S,
        -0.018 * S + t * (L.vaneLen + 0.026 * S),
        Math.sin(t * Math.PI) * 0.018 * S - t * t * 0.016 * S
    ];

    const spinePts = [];
    const spineRadii = [];
    for (let k = 0; k <= 10; k++) {
        const t = k / 10;
        spinePts.push(evalSpine(t));
        spineRadii.push(L.rRachisBase * (1 - t * 0.72) + L.rRachisTip * t * 0.72);
    }
    const rachisGeo = makeTaperedTube(spinePts, spineRadii, 14, 8, { profile: 'round' });
    coreOffset.add(markNamedPart(makeMesh('feather_rachis_shaft', rachisGeo, matRachis)));
    rachisGeo.dispose();

    const veinPts = [];
    const veinRadii = [];
    for (let k = 2; k <= 9; k++) {
        const t = k / 10;
        const p = evalSpine(t);
        veinPts.push([p[0], p[1], p[2] + (0.0085 - t * 0.003) * S]);
        veinRadii.push((0.0068 * (1 - t * 0.55)) * S);
    }
    const veinGeo = makeTaperedTube(veinPts, veinRadii, 10, 6, { profile: 'round' });
    coreOffset.add(makeMesh('feather_rachis_vein', veinGeo, matCoreGlow, false));
    veinGeo.dispose();

    // Primary sculpted feather vane
    const mainVaneGeo = makeFeatherGeo(L.vaneLen * 0.96, L.vaneW, L.vaneThick, {
        segL: 10,
        ringPts: 10,
        droop: 0.026 * S,
        curveX: 0.020 * S,
        asymmetry: 0.14,
        tipSharpness: 0.78,
        style: 'plume_phoenix'
    });
    const mainVaneMesh = makeMesh('feather_main_vane', mainVaneGeo, matPlume);
    mainVaneMesh.position.set(0, 0.028 * S, 0);
    mainVaneMesh.rotation.x = -Math.PI * 0.5;
    coreOffset.add(markNamedPart(mainVaneMesh));
    mainVaneGeo.dispose();

    // Layered notched side barb plumes (Left & Right)
    const barbSpecs = [
        { t: 0.24, lenK: 0.34, wK: 0.34, splay: 0.42, mat: matBarb },
        { t: 0.48, lenK: 0.38, wK: 0.36, splay: 0.34, mat: matPlume },
        { t: 0.70, lenK: 0.30, wK: 0.30, splay: 0.26, mat: matBarb }
    ];
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        for (const [idx, b] of barbSpecs.entries()) {
            const p = evalSpine(b.t);
            const bGeo = makeFeatherGeo(L.vaneLen * b.lenK, L.vaneW * b.wK, L.vaneThick * 0.72, {
                segL: 6,
                ringPts: 6,
                droop: 0.012 * S,
                curveX: sgn * 0.014 * S,
                side: sideTag,
                asymmetry: 0.18,
                tipSharpness: 0.82,
                style: 'plume_phoenix'
            });
            const bMesh = makeMesh(`feather_barb_${sideTag}_${idx + 1}`, bGeo, b.mat);
            bMesh.position.set(p[0] + sgn * 0.008 * S, p[1], p[2] + (idx % 2 === 0 ? 0.004 : -0.004) * S);
            bMesh.rotation.set(
                -Math.PI * 0.5 + (rand() - 0.5) * 0.06,
                sgn * (0.08 + rand() * 0.04),
                -sgn * b.splay
            );
            coreOffset.add(bMesh);
            bGeo.dispose();
        }
    }

    // Chunky vinyl-chibi downy collar plumes around lower calamus
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.18) * Math.PI;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const dPts = [
            [c * 0.008 * S, 0.014 * S, s * 0.008 * S],
            [c * 0.044 * S, 0.056 * S, s * 0.036 * S],
            [c * 0.072 * S, 0.104 * S, s * 0.052 * S]
        ];
        const dGeo = makeTaperedTube(dPts, [0.011 * S, 0.015 * S, 0.004 * S], 8, 6, {
            profile: 'ribbon',
            aspect: 0.42
        });
        coreOffset.add(makeMesh(`feather_down_plume_${i + 1}`, dGeo, matDown));
        dGeo.dispose();
    }

    // Ocellus energy core gem & sculpted twin bezels (front + back 360 detail)
    const ocellusPos = evalSpine(0.66);
    const gemGeo = makeFaceted(makeLatheProfile([
        [0, -L.rGem * 1.25],
        [L.rGem * 0.92, -L.rGem * 0.25],
        [L.rGem * 0.72, L.rGem * 0.55],
        [0, L.rGem * 1.35]
    ], 8, [0.92, 1.0, 0.62]));
    const gemMesh = makeMesh('feather_ocellus_gem', gemGeo, matCoreGlow, false);
    gemMesh.position.set(ocellusPos[0], ocellusPos[1], ocellusPos[2]);
    coreOffset.add(markNamedPart(gemMesh));
    gemGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGem * 0.76, 0],
        [L.rGem * 1.18, 0],
        [L.rGem * 1.12, 0.011 * S],
        [L.rGem * 0.76, 0.011 * S]
    ], 12, [0.96, 1.0, 1.28]));
    for (const [bTag, zSign] of [['f', 1], ['b', -1]]) {
        const bezel = makeMesh(`feather_ocellus_bezel_${bTag}`, bezelGeo, matMetal);
        bezel.position.set(ocellusPos[0], ocellusPos[1], ocellusPos[2] + zSign * 0.007 * S);
        bezel.rotation.x = zSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        coreOffset.add(bezel);
    }
    bezelGeo.dispose();

    // Luminous phoenix apex tip
    const tipBase = evalSpine(0.88);
    const tipEnd = evalSpine(1.02);
    const tipPts = [
        tipBase,
        [(tipBase[0] + tipEnd[0]) * 0.5, (tipBase[1] + tipEnd[1]) * 0.5, (tipBase[2] + tipEnd[2]) * 0.5 + 0.005 * S],
        [tipEnd[0], tipEnd[1] + 0.016 * S, tipEnd[2] - 0.006 * S]
    ];
    const tipGeo = makeTaperedTube(tipPts, [0.018 * S, 0.014 * S, 0.002 * S], 8, 6, {
        profile: 'ribbon',
        aspect: 0.45
    });
    coreOffset.add(markNamedPart(makeMesh('feather_luminous_tip', tipGeo, matCoreGlow, false)));
    tipGeo.dispose();

    // ---- Optional Orbiting Rune Halo Ring, Spark Motes & Clasp Wings ----
    if (L.hasHaloRings) {
        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const wingPts = [
                [sgn * L.rFerrule * 0.95, L.plinthH + L.ferruleH * 0.56, 0],
                [sgn * L.rFerrule * 2.25, L.plinthH + L.ferruleH * 0.92, -0.010 * S],
                [sgn * L.rFerrule * 3.15, L.plinthH + L.ferruleH * 1.48, -0.022 * S]
            ];
            const wingGeo = bakeConvexEdgeHighlight(makeTaperedTube(wingPts, [0.010 * S, 0.014 * S, 0.004 * S], 8, 6, {
                profile: 'ribbon',
                aspect: 0.36
            }));
            animGroup.add(makeMesh(`feather_clasp_wing_${sideTag}`, wingGeo, matMetal));
            wingGeo.dispose();
        }

        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY + L.vaneLen * 0.44, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.015, bobHz: 0.85 }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', [0.30, 0, -0.18]);

        const haloRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rHalo, -0.007 * S],
            [L.rHalo + 0.012 * S, -0.004 * S],
            [L.rHalo + 0.012 * S, 0.004 * S],
            [L.rHalo, 0.007 * S],
            [L.rHalo - 0.004 * S, 0.003 * S],
            [L.rHalo - 0.004 * S, -0.003 * S],
            [L.rHalo, -0.007 * S]
        ], 24));
        const haloMesh = markNamedPart(makeMesh('feather_halo_ring', haloRingGeo, matMetal, false));
        haloMesh.userData.allowFloat = true;
        ring1Offset.add(haloMesh);
        haloRingGeo.dispose();

        const haloGlowGeo = makeLatheProfile([
            [L.rHalo + 0.011 * S, -0.0028 * S],
            [L.rHalo + 0.016 * S, 0],
            [L.rHalo + 0.011 * S, 0.0028 * S],
            [L.rHalo + 0.011 * S, -0.0028 * S]
        ], 24);
        const haloGlowMesh = makeMesh('feather_halo_trim', haloGlowGeo, matCoreGlow, false);
        haloGlowMesh.userData.allowFloat = true;
        ring1Offset.add(haloGlowMesh);
        haloGlowGeo.dispose();

        const moteGeo = makeFaceted(new THREE.OctahedronGeometry(L.rMote, 0));
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.15) * Math.PI;
            const mote = makeMesh(`feather_spark_mote_${i + 1}`, moteGeo, matCoreGlow, false);
            mote.position.set(
                Math.cos(ang) * (L.rHalo + 0.022 * S),
                (i % 2 === 0 ? 1 : -1) * 0.028 * S,
                Math.sin(ang) * (L.rHalo + 0.022 * S)
            );
            mote.scale.set(0.85, 1.35, 0.85);
            mote.userData.allowFloat = true;
            ring1Offset.add(mote);
        }
        moteGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_feather_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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