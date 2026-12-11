// Asset: fireball_projectile | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// Archetype: projectile_ammo (arcane_bolt) | Rig: projectile_flight | Pivot: center (+Z flight)
export const meta = {
    id: 'fireball_projectile',
    name: 'Arcane Fireball Projectile',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'fireball', 'magic', 'arcane', 'mage', 'fire', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        flamePalette: { type: 'select', group: 'style', default: 'solar_amber', options: ['solar_amber', 'crimson_magma', 'azure_inferno'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trailLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.56, max: 1.00, step: 0.06 },
        flameVaneCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasRuneRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Fireball', values: { flamePalette: 'solar_amber', accentColor: '', trailLength: 0.78, flameVaneCount: 4, hasRuneRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ember Bolt', values: { flamePalette: 'solar_amber', accentColor: '', trailLength: 0.56, flameVaneCount: 3, hasRuneRing: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Meteor Flare', values: { flamePalette: 'crimson_magma', accentColor: '', trailLength: 1.00, flameVaneCount: 6, hasRuneRing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Azure Astral Flame', values: { flamePalette: 'azure_inferno', accentColor: '#00E5FF', trailLength: 0.84, flameVaneCount: 4, hasRuneRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pyre Comet', values: { flamePalette: 'crimson_magma', accentColor: '#FF3B6B', trailLength: 0.72, flameVaneCount: 5, hasRuneRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['pyromancer_rune_staff', 'frost_shard_projectile', 'fireball_impact_vfx', 'ember_spellbook_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeSmoothBlob, makeVolumetricShellPair, makeBeveledExtrude,
        makeRecessedPanel, makeTaperedTube, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flamePalette = pick(options.flamePalette, ['solar_amber', 'crimson_magma', 'azure_inferno'], 'solar_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trailLength = clamp(options.trailLength, 0.56, 1.00, 0.78);
    const flameVaneCount = clampInt(options.flameVaneCount, 3, 6, 4);
    const hasRuneRing = options.hasRuneRing !== undefined ? Boolean(options.hasRuneRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ flamePalette, accentColor, trailLength, flameVaneCount, hasRuneRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        solar_amber: { core: '#FFF3B0', halo: '#FF9E2C', flame: '#FF6B1A', tip: '#C93B4B', collar: '#D4A24C', obsidian: '#3A414A' },
        crimson_magma: { core: '#FFD166', halo: '#FF3B6B', flame: '#D92B3A', tip: '#7A1C2E', collar: '#C8923E', obsidian: '#2E333B' },
        azure_inferno: { core: '#E0FBFF', halo: '#00E5FF', flame: '#2F6FD6', tip: '#4A38A8', collar: '#B8C4D0', obsidian: '#323A46' }
    };
    const pal = PALETTES[flamePalette] || PALETTES.solar_amber;
    const coreHex = resolveHex(accentColor, pal.core);
    const haloHex = resolveHex(accentColor, pal.halo);

    const lenScaled = trailLength * S;
    const halfL = lenScaled * 0.5;
    const rHead = 0.088 * S;
    const headZ = halfL - rHead * 1.12;
    const collarZ = headZ - rHead * 1.10;
    const tailZ = -halfL + 0.035 * S;

    const L = strictLayout({
        S,
        len: lenScaled,
        halfL,
        rHead,
        rShaft: 0.030 * S,
        rCollar: 0.064 * S,
        rRing: 0.118 * S,
        headZ,
        collarZ,
        collarLen: 0.078 * S,
        tailZ,
        vaneLen: Math.min(0.24 * S, lenScaled * 0.34),
        noseZ: headZ + rHead * 1.18
    });

    const matCore = makeMat('mat_fb_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.65 : 0.55,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.55,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true, aoAxis: 'uniform'
    });
    const matHalo = makeMat('mat_fb_halo', 'glass_clear', {
        color: haloHex, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide,
        emissive: haloHex, emissiveIntensity: nightMode ? 0.55 : 0.20,
        dayEmissive: haloHex, dayEmissiveIntensity: 0.20,
        nightEmissive: haloHex, nightEmissiveIntensity: 0.55,
        nightUseAccent: true, aoAxis: 'uniform'
    });
    const matFlame = makeMat('mat_fb_flame', 'primary_surface', {
        color: pal.flame, roughness: 0.44, metalness: 0.04,
        emissive: pal.flame, emissiveIntensity: nightMode ? 0.38 : 0.16,
        dayEmissive: pal.flame, dayEmissiveIntensity: 0.16,
        nightEmissive: pal.flame, nightEmissiveIntensity: 0.38,
        aoAxis: 'radial_y'
    });
    const matFlameTip = makeMat('mat_fb_tip', 'cloth_accent', {
        color: pal.tip, roughness: 0.52, metalness: 0.04,
        emissive: pal.tip, emissiveIntensity: nightMode ? 0.24 : 0.08,
        dayEmissive: pal.tip, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.tip, nightEmissiveIntensity: 0.24,
        aoAxis: 'uniform'
    });
    const matCollar = makeMat('mat_fb_collar', 'metal_hardware', {
        color: pal.collar, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matObsidian = makeMat('mat_fb_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.86, metalness: 0.04, microKind: 'stone', aoAxis: 'uniform'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flamePalette] || PALETTES.solar_amber;
        const cHex = rHex(applied.accentColor, p.core);
        const hHex = rHex(applied.accentColor, p.halo);
        if (matByName.mat_fb_core) {
            matByName.mat_fb_core.color.set(cHex);
            setDayEmissive(matByName.mat_fb_core, cHex, 0.55);
            setNightEmissive(matByName.mat_fb_core, cHex, 1.65);
        }
        if (matByName.mat_fb_halo) {
            matByName.mat_fb_halo.color.set(hHex);
            setDayEmissive(matByName.mat_fb_halo, hHex, 0.20);
            setNightEmissive(matByName.mat_fb_halo, hHex, 0.55);
        }
        if (matByName.mat_fb_flame) {
            matByName.mat_fb_flame.color.set(p.flame);
            setDayEmissive(matByName.mat_fb_flame, p.flame, 0.16);
            setNightEmissive(matByName.mat_fb_flame, p.flame, 0.38);
        }
        if (matByName.mat_fb_tip) {
            matByName.mat_fb_tip.color.set(p.tip);
            setDayEmissive(matByName.mat_fb_tip, p.tip, 0.08);
            setNightEmissive(matByName.mat_fb_tip, p.tip, 0.24);
        }
        if (matByName.mat_fb_collar) matByName.mat_fb_collar.color.set(p.collar);
        if (matByName.mat_fb_obsidian) matByName.mat_fb_obsidian.color.set(p.obsidian);
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    // Stage 1: Dual-layer molten fireball warhead + volcanic obsidian cage prongs & brass crests
    const headGeo = makeSmoothBlob(L.rHead, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.6, scaleX: 1.0, scaleY: 1.0, scaleZ: 1.18, seed: 17 });
    const headShell = makeVolumetricShellPair('proj_fireball_head', headGeo, matCore, matHalo, { coreScale: 0.74, gltfSafeOpaqueCore: true });
    headShell.group.position.set(0, 0, L.headZ);
    spinPivot.add(markNamedPart(headShell.group));
    headGeo.dispose();

    const prongPts = [
        [0, L.rCollar * 0.86, L.collarZ + L.collarLen * 0.25],
        [0, L.rHead * 1.12, L.headZ - L.rHead * 0.20],
        [0, L.rHead * 1.02, L.headZ + L.rHead * 0.42],
        [0, L.rHead * 0.48, L.headZ + L.rHead * 0.96]
    ];
    const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(prongPts, [0.015 * S, 0.013 * S, 0.010 * S, 0.005 * S], 14, 6, { profile: 'd_trim', normalHint: [0, 1, 0] }), 0.14);
    for (let i = 0; i < 4; i++) {
        const prong = makeMesh(`proj_nose_prong_${i + 1}`, prongGeo, matObsidian);
        prong.rotation.z = (i * Math.PI) * 0.5;
        spinPivot.add(prong);
    }
    prongGeo.dispose();

    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.075 * S, 0.006 * S], [0.095 * S, 0.028 * S], [0.032 * S, 0.040 * S], [-0.012 * S, 0.014 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S }), 0.15);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const crest = makeMesh(`proj_crown_crest_${i + 1}`, crestGeo, matCollar);
        crest.rotation.z = ang;
        crest.position.set(Math.cos(ang) * L.rCollar * 0.82, Math.sin(ang) * L.rCollar * 0.82, L.collarZ + 0.01 * S);
        spinPivot.add(crest);
    }
    crestGeo.dispose();

    // Stage 2: Sculpted gilded ferrule collar, recessed thermal vents, and arcane glyph stencil
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rShaft * 1.15, 0], [L.rCollar * 0.96, L.collarLen * 0.24],
        [L.rCollar * 1.04, L.collarLen * 0.62], [L.rCollar * 0.88, L.collarLen], [0, L.collarLen]
    ], 14), 0.14);
    collarGeo.rotateX(Math.PI * 0.5);
    const collar = markNamedPart(makeMesh('proj_arcane_collar', collarGeo, matCollar));
    collar.position.set(0, 0, L.collarZ - L.collarLen * 0.45);
    spinPivot.add(collar);
    collarGeo.dispose();

    const ventGeo = makeRecessedPanel(0.026 * S, 0.044 * S, 0.018 * S, 0.005 * S, 0.008 * S, 0.002 * S);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5;
        const vent = makeMesh(`proj_collar_vent_${i + 1}`, ventGeo, matObsidian);
        vent.position.set(Math.cos(a) * L.rCollar * 0.94, Math.sin(a) * L.rCollar * 0.94, L.collarZ + 0.002 * S);
        vent.rotation.set(Math.PI * 0.5, 0, a - Math.PI * 0.5);
        spinPivot.add(vent);
    }
    ventGeo.dispose();

    const matStencil = makeCanvasDecal('mat_fb_rune_stencil', (ctx2d, w, h) => {
        ctx2d.strokeStyle = '#FFF3B0';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(6, 6, w - 12, h - 12);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.72, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.28, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 128, height: 64, roughness: 0.28, metalness: 0.22 });
    mountSurfaceDecal('proj_rune_stencil', collar, matStencil, [0.030 * S, 0.026 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });

    // Stage 3: Tapered flame fuselage, spiral flame ribbons, obsidian slag ribs & bronze bands
    const bodyStartZ = L.tailZ + 0.025 * S;
    const bodyEndZ = L.collarZ + 0.01 * S;
    const bodyMidZ = (bodyStartZ + bodyEndZ) * 0.5;
    const bodyGeo = makeLatheProfile([
        [0, bodyStartZ], [L.rShaft * 0.62, bodyStartZ],
        [L.rShaft * 0.92, bodyStartZ + (bodyEndZ - bodyStartZ) * 0.26],
        [L.rShaft * 1.18, bodyMidZ],
        [L.rShaft * 1.48, bodyEndZ - 0.03 * S],
        [L.rShaft * 1.32, bodyEndZ], [0, bodyEndZ]
    ], 14);
    bodyGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('proj_main_body', bodyGeo, matFlame)));
    bodyGeo.dispose();

    for (let rIdx = 0; rIdx < 2; rIdx++) {
        const ribPts = [];
        const ribRadii = [];
        const phase = rIdx * Math.PI;
        for (let k = 0; k <= 20; k++) {
            const t = k / 20;
            const z = bodyStartZ + 0.02 * S + t * (bodyEndZ - bodyStartZ - 0.03 * S);
            const ang = phase + t * Math.PI * 3.2;
            const r = L.rShaft * (0.72 + 0.78 * t) + 0.010 * S;
            ribPts.push([Math.cos(ang) * r, Math.sin(ang) * r, z]);
            ribRadii.push((0.006 + 0.007 * t) * S);
        }
        const ribGeo = makeTaperedTube(ribPts, ribRadii, 20, 6, { profile: 'ribbon', aspect: 1.55 });
        spinPivot.add(markNamedPart(makeMesh(`proj_flame_ribbon_${rIdx + 1}`, ribGeo, matFlameTip)));
        ribGeo.dispose();
    }

    const slagLen = Math.max(0.14 * S, (bodyEndZ - bodyStartZ) * 0.56);
    const slagGeo = makeRoundedBox(0.010 * S, 0.012 * S, slagLen, 0.003 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const slag = makeMesh(`proj_slag_rib_${i + 1}`, slagGeo, matObsidian);
        slag.position.set(Math.cos(a) * L.rShaft * 1.08, Math.sin(a) * L.rShaft * 1.08, bodyMidZ + 0.02 * S);
        slag.rotation.z = a;
        spinPivot.add(slag);
    }
    slagGeo.dispose();

    const bandGeo = makeLatheProfile([
        [L.rShaft * 0.85, 0], [L.rShaft * 1.46, 0.005 * S],
        [L.rShaft * 1.46, 0.020 * S], [L.rShaft * 0.85, 0.025 * S]
    ], 12);
    bandGeo.rotateX(Math.PI * 0.5);
    for (const [bi, bz] of [[1, bodyStartZ + L.vaneLen * 0.88], [2, bodyMidZ + (bodyEndZ - bodyMidZ) * 0.42]]) {
        const band = makeMesh(`proj_tail_band_${bi}`, bandGeo, matCollar);
        band.position.set(0, 0, bz);
        spinPivot.add(band);
    }
    bandGeo.dispose();

    // Stage 4: Helical swept flame vanes, recessed combustion nozzle & trailing ember shards
    const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [L.vaneLen * 0.90, 0], [L.vaneLen, 0.048 * S],
        [L.vaneLen * 0.62, 0.068 * S], [L.vaneLen * 0.46, 0.042 * S],
        [L.vaneLen * 0.26, 0.056 * S], [0.015 * S, 0.018 * S]
    ], 0.009 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S }), 0.14);
    for (let i = 0; i < flameVaneCount; i++) {
        const ang = (i / flameVaneCount) * Math.PI * 2;
        const vaneMat = i % 2 === 0 ? matFlame : matFlameTip;
        const vane = markNamedPart(makeMesh(`proj_flame_vane_${i + 1}`, vaneGeo, vaneMat));
        vane.rotation.order = 'ZYX';
        vane.rotation.set(0.085, 0, ang);
        vane.position.set(Math.cos(ang) * L.rShaft * 0.72, Math.sin(ang) * L.rShaft * 0.72, bodyStartZ + 0.012 * S);
        spinPivot.add(vane);
    }
    vaneGeo.dispose();

    const nozzleGeo = makeRecessedPanel(L.rShaft * 2.15, L.rShaft * 2.15, 0.048 * S, 0.007 * S, 0.024 * S, 0.003 * S);
    const nozzle = markNamedPart(makeMesh('proj_rear_nozzle', nozzleGeo, matObsidian));
    nozzle.rotation.y = Math.PI;
    nozzle.position.set(0, 0, L.tailZ + 0.015 * S);
    spinPivot.add(nozzle);
    nozzleGeo.dispose();

    const nozzleCoreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rShaft * 0.56, 0));
    const nozzleCore = makeMesh('proj_nozzle_core', nozzleCoreGeo, matCore, false);
    nozzleCore.position.set(0, 0, L.tailZ + 0.012 * S);
    spinPivot.add(nozzleCore);
    nozzleCoreGeo.dispose();

    const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));
    for (let i = 0; i < flameVaneCount; i++) {
        const ang = (i / flameVaneCount) * Math.PI * 2 + Math.PI / flameVaneCount;
        const shard = makeMesh(`proj_ember_shard_${i + 1}`, emberGeo, matCore, false);
        shard.position.set(Math.cos(ang) * L.rShaft * 2.35, Math.sin(ang) * L.rShaft * 2.35, bodyStartZ + 0.04 * S + (i % 2) * 0.05 * S);
        shard.rotation.set(ang * 0.5, ang, 0.4);
        shard.userData.allowFloat = true;
        spinPivot.add(shard);
    }
    emberGeo.dispose();

    // Optional counter-rotating arcane rune ring on core_pivot
    if (hasRuneRing) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.collarZ], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.009 * S, 8, 20);
        const ringMesh = makeMesh('proj_rune_ring', ringGeo, matCollar, false);
        ringMesh.userData.allowFloat = true;
        corePivot.add(ringMesh);
        ringGeo.dispose();

        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const gem = makeMesh(`proj_ring_gem_${i + 1}`, gemGeo, matCore, false);
            gem.position.set(Math.cos(a) * L.rRing, Math.sin(a) * L.rRing, 0);
            gem.userData.allowFloat = true;
            corePivot.add(gem);
        }
        gemGeo.dispose();

        const claspGeo = makeRoundedBox(0.022 * S, 0.026 * S, 0.024 * S, 0.004 * S, 1, 2.4);
        for (const [ci, a] of [[1, Math.PI * 0.25], [2, Math.PI * 1.25]]) {
            const clasp = makeMesh(`proj_ring_clasp_${ci}`, claspGeo, matObsidian, false);
            clasp.position.set(Math.cos(a) * L.rRing, Math.sin(a) * L.rRing, 0);
            clasp.rotation.z = a;
            clasp.userData.allowFloat = true;
            corePivot.add(clasp);
        }
        claspGeo.dispose();
    }

    addSocket('nose_hit', animGroup, [0, 0, L.noseZ], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, L.tailZ - 0.015 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_projectile_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}