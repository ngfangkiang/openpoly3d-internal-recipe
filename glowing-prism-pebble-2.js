// Asset: glowing_prism_pebble | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | SubCategory: powerup_relic
// Faceted glowing prism crystal nestled in a river-worn stone pebble cradle with optional brass prongs & orbiting shard ring.

export const meta = {
    id: 'glowing_prism_pebble',
    name: 'Glowing Prism Pebble',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'powerup_relic', 'light_source'],
    sceneTags: ['prism', 'pebble', 'crystal', 'gem', 'powerup', 'pickup', 'relic', 'magic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        prismHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 },
        hasProngSetting: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Prism Relic Pebble', values: { rarity: 'epic', accentColor: '', prismHeight: 1.0, hasProngSetting: true, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Raw River Prism', values: { rarity: 'rare', accentColor: '', prismHeight: 0.75, hasProngSetting: false, hasOrbitRing: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Sovereign Prism', values: { rarity: 'legendary', accentColor: '', prismHeight: 1.30, hasProngSetting: true, hasOrbitRing: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Night Prism', values: { rarity: 'epic', accentColor: '#00E5FF', prismHeight: 1.05, hasProngSetting: true, hasOrbitRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crowned Ruby Pebble', values: { rarity: 'legendary', accentColor: '#FF3B6B', prismHeight: 1.20, hasProngSetting: true, hasOrbitRing: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['golden_elixir_flask', 'arcane_mana_crystal_shard', 'luminous_star_orb', 'runic_stone_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, mountPivotAtLocal, makeOffsetGroup,
        makeMat, makeMesh, makeLatheProfile, makeSmoothBlob, makeRoundedBox, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const prismHeight = clamp(options.prismHeight, 0.75, 1.35, 1.0);
    const hasProngSetting = options.hasProngSetting !== undefined ? Boolean(options.hasProngSetting) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, prismHeight, hasProngSetting, hasOrbitRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { core: '#00E5FF', sub: '#38BDF8', metal: '#B8C4D0', stone: '#6E7785', stoneDark: '#4D5563', shell: '#D8F5FF' },
        epic: { core: '#B76EFF', sub: '#00E5FF', metal: '#D4A24C', stone: '#676E7A', stoneDark: '#474D59', shell: '#E6DCFF' },
        legendary: { core: '#FF3B6B', sub: '#FF9E2C', metal: '#E6B84C', stone: '#5F636E', stoneDark: '#3E424C', shell: '#FFE0EA' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);
    const subHex = resolveHex(accentColor, pal.sub);

    const L = strictLayout({
        S,
        prismHeight,
        hasProngSetting,
        hasOrbitRing,
        rCradle: 0.148 * S,
        cradleH: 0.112 * S,
        rPrism: 0.098 * S,
        rCore: 0.068 * S,
        prismHalfH: 0.132 * S * prismHeight,
        coreCenterY: 0.195 * S,
        rRing: 0.198 * S,
        rMedallion: 0.036 * S
    });

    const matStone = makeMat('mat_pebble_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_pebble_slate', 'secondary_trim', {
        color: pal.stoneDark, roughness: 0.84, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_pebble_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRing = makeMat('mat_orbit_ring', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matShell = makeMat('mat_prism_shell', 'glass_clear', {
        color: pal.shell, roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_prism_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matBud = makeMat('mat_prism_bud', 'emissive_core', {
        color: subHex, roughness: 0.14, metalness: 0.10,
        emissive: subHex, emissiveIntensity: nightMode ? 1.05 : 0.26,
        dayEmissive: subHex, dayEmissiveIntensity: 0.26,
        nightEmissive: subHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_pebble_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#333A45';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.lineTo(cx + r * 0.42, cy);
        ctx.lineTo(cx, cy + r * 0.62);
        ctx.lineTo(cx - r * 0.42, cy);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.032;
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.22,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const cHex = rHex(applied.accentColor, p.core);
        const sHex = rHex(applied.accentColor, p.sub);
        if (matByName.mat_pebble_stone) matByName.mat_pebble_stone.color.set(p.stone);
        if (matByName.mat_pebble_slate) matByName.mat_pebble_slate.color.set(p.stoneDark);
        if (matByName.mat_pebble_brass) matByName.mat_pebble_brass.color.set(p.metal);
        if (matByName.mat_orbit_ring) matByName.mat_orbit_ring.color.set(p.metal);
        if (matByName.mat_prism_shell) matByName.mat_prism_shell.color.set(p.shell);
        if (matByName.mat_prism_core) {
            matByName.mat_prism_core.color.set(cHex);
            setDayEmissive(matByName.mat_prism_core, cHex, 0.42);
            setNightEmissive(matByName.mat_prism_core, cHex, 1.45);
        }
        if (matByName.mat_prism_bud) {
            matByName.mat_prism_bud.color.set(sHex);
            setDayEmissive(matByName.mat_prism_bud, sHex, 0.26);
            setNightEmissive(matByName.mat_prism_bud, sHex, 1.05);
        }
        if (matByName.mat_pebble_rune_decal) {
            setDayEmissive(matByName.mat_pebble_rune_decal, cHex, 0.18);
            setNightEmissive(matByName.mat_pebble_rune_decal, cHex, 0.85);
        }
    });

    // Primary: River-worn stone pebble cradle base (flat bottom for rock-solid floor contact)
    const baseGeo = makeLatheProfile([
        [0, 0], [L.rCradle * 0.84, 0], [L.rCradle * 0.98, L.cradleH * 0.34],
        [L.rCradle * 0.92, L.cradleH * 0.78], [L.rCradle * 0.66, L.cradleH],
        [L.rCradle * 0.46, L.cradleH * 0.72], [0, L.cradleH * 0.64]
    ], 16, [1.06, 1.0, 0.96]);
    const baseMesh = markNamedPart(makeMesh('pebble_cradle_base', baseGeo, matStone));
    animGroup.add(baseMesh);
    baseGeo.dispose();

    // Secondary: 4 asymmetric sculpted river-pebble lobes cradling the prism
    const lobeSpecs = [
        { ang: 0.55, rDist: 0.088, rx: 0.082, ry: 0.068, rz: 0.072, y: 0.066, mat: matStone },
        { ang: 2.25, rDist: 0.092, rx: 0.086, ry: 0.078, rz: 0.076, y: 0.074, mat: matStoneDark },
        { ang: 3.85, rDist: 0.086, rx: 0.078, ry: 0.072, rz: 0.074, y: 0.068, mat: matStone },
        { ang: 5.35, rDist: 0.090, rx: 0.074, ry: 0.060, rz: 0.070, y: 0.058, mat: matStoneDark }
    ];
    for (let i = 0; i < lobeSpecs.length; i++) {
        const sp = lobeSpecs[i];
        const lGeo = makeSmoothBlob(1.0, {
            wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.2,
            scaleX: sp.rx * S, scaleY: sp.ry * S, scaleZ: sp.rz * S, seed: 101 + i * 17
        });
        const lMesh = makeMesh(`pebble_lobe_${i + 1}`, lGeo, sp.mat);
        lMesh.position.set(Math.cos(sp.ang) * sp.rDist * S, sp.y * S, Math.sin(sp.ang) * sp.rDist * S);
        lMesh.rotation.set((rand() - 0.5) * 0.10, sp.ang, (rand() - 0.5) * 0.10);
        animGroup.add(lMesh);
        lGeo.dispose();
    }

    // Tertiary: 3 ground-hugging companion river pebbles tucked around base seam
    const accentSpecs = [
        { x: 0.118, z: 0.068, rx: 0.040, ry: 0.024, rz: 0.034 },
        { x: -0.112, z: 0.076, rx: 0.036, ry: 0.022, rz: 0.030 },
        { x: -0.042, z: -0.122, rx: 0.046, ry: 0.026, rz: 0.038 }
    ];
    for (let i = 0; i < accentSpecs.length; i++) {
        const ac = accentSpecs[i];
        const aGeo = makeSmoothBlob(1.0, {
            wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.0,
            scaleX: ac.rx * S, scaleY: ac.ry * S, scaleZ: ac.rz * S, seed: 303 + i * 13
        });
        const aMesh = makeMesh(`pebble_accent_${i + 1}`, aGeo, i % 2 === 0 ? matStoneDark : matStone);
        aMesh.position.set(ac.x * S, ac.ry * 0.72 * S, ac.z * S);
        aMesh.rotation.y = rand() * Math.PI;
        animGroup.add(aMesh);
        aGeo.dispose();
    }

    // Front medallion boss + circular rune decal mounted cleanly on unobstructed +Z face
    const medGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rMedallion * 2.0, L.rMedallion * 2.0, 0.018 * S, 0.006 * S, 2, 2.4));
    const medMesh = markNamedPart(makeMesh('pebble_front_medallion', medGeo, matMetal));
    medMesh.position.set(0, L.cradleH * 0.52, L.rCradle * 0.90);
    animGroup.add(medMesh);
    medGeo.dispose();

    const decalSize = L.rMedallion * 1.65;
    mountSurfaceDecal('pebble_rune_decal', medMesh, matRuneDecal, [decalSize, decalSize], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Energy Core Pivot: Faceted inner glowing prism + outer crystal shell
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: {
            spinRpm: roleProfile.idleMotion ? roleProfile.idleMotion.spinRpm : 10,
            spinAxis: 'y',
            bobAmpMeters: 0.008 * S,
            bobHz: 1.05
        }
    });
    const coreOffset = makeOffsetGroup(corePivot, 'core_offset', { rot: [0.06, 0.35, -0.05] });

    const innerGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.prismHalfH * 0.74],
        [L.rCore * 0.78, -L.prismHalfH * 0.32],
        [L.rCore, 0.010 * S],
        [L.rCore * 0.72, L.prismHalfH * 0.44],
        [0, L.prismHalfH * 0.80]
    ], 6)));
    coreOffset.add(markNamedPart(makeMesh('prism_inner_core', innerGeo, matCore, false)));
    innerGeo.dispose();

    const shellGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.prismHalfH * 0.90],
        [L.rPrism * 0.82, -L.prismHalfH * 0.36],
        [L.rPrism, 0.012 * S],
        [L.rPrism * 0.74, L.prismHalfH * 0.48],
        [0, L.prismHalfH]
    ], 6)));
    coreOffset.add(markNamedPart(makeMesh('prism_outer_shell', shellGeo, matShell, false)));
    shellGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [L.rPrism * 0.92, -0.006 * S],
        [L.rPrism * 1.07, 0.008 * S],
        [L.rPrism * 1.07, 0.022 * S],
        [L.rPrism * 0.92, 0.032 * S]
    ], 6)));
    coreOffset.add(makeMesh('prism_core_band', bandGeo, matMetal));
    bandGeo.dispose();

    // Secondary: 4 asymmetric satellite prism crystal buds sprouting from stone crevices (4-view detail)
    const budSpecs = [
        { ang: 1.15, rDist: 0.092, y: 0.095, h: 0.074, r: 0.024, tilt: 0.38 },
        { ang: 2.85, rDist: 0.098, y: 0.092, h: 0.088, r: 0.028, tilt: 0.44 },
        { ang: 4.45, rDist: 0.090, y: 0.088, h: 0.068, r: 0.022, tilt: 0.40 },
        { ang: 5.85, rDist: 0.086, y: 0.086, h: 0.062, r: 0.020, tilt: 0.36 }
    ];
    for (let i = 0; i < budSpecs.length; i++) {
        const b = budSpecs[i];
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.014 * S],
            [b.r * S, 0],
            [b.r * 0.78 * S, b.h * 0.65 * S],
            [0, b.h * S]
        ], 5)));
        const bMesh = makeMesh(`prism_bud_${i + 1}`, bGeo, matBud, false);
        bMesh.position.set(Math.cos(b.ang) * b.rDist * S, b.y * S, Math.sin(b.ang) * b.rDist * S);
        bMesh.rotation.set(Math.sin(b.ang) * b.tilt, -b.ang, -Math.cos(b.ang) * b.tilt);
        animGroup.add(bMesh);
        bGeo.dispose();
    }

    // Structure Knob 1: Gilded brass prong setting, plinth collar & chunky 1.5x studs
    if (hasProngSetting) {
        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCradle * 0.90, 0], [L.rCradle * 0.96, 0.018 * S],
            [L.rCradle * 0.88, 0.030 * S], [L.rCradle * 0.74, 0.030 * S], [0, 0.012 * S]
        ], 8));
        animGroup.add(markNamedPart(makeMesh('pebble_plinth_collar', collarGeo, matMetal)));
        collarGeo.dispose();

        const evalClawR = (t) => {
            const rBot = L.rCradle * 0.88;
            const rMid = L.rPrism * 1.24;
            const rTop = L.rPrism * 0.96;
            return t < 0.5
                ? rBot + (rMid - rBot) * (t * 2)
                : rMid + (rTop - rMid) * ((t - 0.5) * 2);
        };

        const studGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const clawPts = [];
            for (let k = 0; k <= 6; k++) {
                const t = k / 6;
                const y = 0.016 * S + t * (L.coreCenterY + L.prismHalfH * 0.28 - 0.016 * S);
                const r = evalClawR(t);
                clawPts.push([c * r, y, s * r]);
            }
            const clawGeo = makeTaperedTube(clawPts, [0.011 * S, 0.009 * S, 0.006 * S], 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`pebble_brass_prong_${i + 1}`, clawGeo, matMetal));
            clawGeo.dispose();

            const stud = makeMesh(`pebble_prong_stud_${i + 1}`, studGeo, matMetal);
            stud.position.set(c * L.rCradle * 0.93, 0.022 * S, s * L.rCradle * 0.93);
            animGroup.add(stud);
        }
        studGeo.dispose();
    }

    // Structure Knob 2: Orbiting brass prism ring with 3 floating crystal motes
    if (hasOrbitRing) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.34, 0, -0.22] });

        const ringPts = [];
        const segs = 24;
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.0075 * S, 24, 6, { closed: true, profile: 'strap' });
        const ringMesh = markNamedPart(makeMesh('prism_orbit_ring', ringGeo, matRing));
        ringMesh.userData.allowFloat = true;
        ringOffset.add(ringMesh);
        ringGeo.dispose();

        const moteGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.022 * S], [0.013 * S, 0], [0, 0.022 * S]
        ], 4)));
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2;
            const mote = makeMesh(`prism_orbit_mote_${i + 1}`, moteGeo, matCore, false);
            mote.position.set(Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing);
            mote.userData.allowFloat = true;
            ringOffset.add(mote);
        }
        moteGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coreCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_prism_pebble_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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