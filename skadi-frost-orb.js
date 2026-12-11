// Asset: skadi_frost_orb | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Style: vinyl_chibi
// Nordic glacial orb on a rune-carved slate plinth with faceted heart crystal, counter-rotating astrolabe rings & frost crown.

export const meta = {
    id: 'skadi_frost_orb',
    name: 'Skadi Frost Orb',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'powerup_relic', 'frost_arcane_orb'],
    sceneTags: ['orb', 'frost', 'ice', 'nordic', 'skadi', 'relic', 'powerup', 'pickup', 'magic', 'winter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        orbRadius: { type: 'number', group: 'proportion', default: 0.145, min: 0.12, max: 0.17, step: 0.01 },
        hasRuneRings: { type: 'boolean', group: 'structure', default: true },
        hasFrostCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Skadi Frost Orb',
            values: { rarity: 'epic', accentColor: '', orbRadius: 0.145, hasRuneRings: true, hasFrostCrown: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Rime Sphere',
            values: { rarity: 'rare', accentColor: '', orbRadius: 0.12, hasRuneRings: false, hasFrostCrown: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Sovereign Glacier Relic',
            values: { rarity: 'legendary', accentColor: '', orbRadius: 0.17, hasRuneRings: true, hasFrostCrown: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Aurora Solstice Glow',
            values: { rarity: 'epic', accentColor: '#00E5FF', orbRadius: 0.15, hasRuneRings: true, hasFrostCrown: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Runic Astrolabe Orb',
            values: { rarity: 'legendary', accentColor: '#7CE8FF', orbRadius: 0.14, hasRuneRings: true, hasFrostCrown: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['skadi_frost_bow', 'nordic_rune_pedestal', 'arctic_ice_crystal_cluster', 'winter_shaman_staff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, inferPropVfxRoleProfile, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const orbRadius = clamp(options.orbRadius, 0.12, 0.17, 0.145);
    const hasRuneRings = options.hasRuneRings !== undefined ? Boolean(options.hasRuneRings) : true;
    const hasFrostCrown = options.hasFrostCrown !== undefined ? Boolean(options.hasFrostCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, orbRadius, hasRuneRings, hasFrostCrown, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { core: '#38BDF8', ice: '#BCE8FF', metal: '#9AA8B8', trim: '#C6D4E1', slate: '#4B5665', leather: '#4D3B32' },
        epic: { core: '#00E5FF', ice: '#D4F3FF', metal: '#B8C4D0', trim: '#D4A24C', slate: '#434E5E', leather: '#5A3A22' },
        legendary: { core: '#7CF3FF', ice: '#EEF8FF', metal: '#CBD6E2', trim: '#E5B952', slate: '#3B4554', leather: '#473026' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const rOrbVal = orbRadius * S;
    const baseHVal = 0.095 * S;
    const L = strictLayout({
        S,
        rOrb: rOrbVal,
        baseH: baseHVal,
        rBaseFoot: Math.max(0.135 * S, rOrbVal * 0.94),
        rBaseWaist: Math.max(0.105 * S, rOrbVal * 0.74),
        rBaseTop: Math.max(0.118 * S, rOrbVal * 0.82),
        orbCenterY: baseHVal + rOrbVal + 0.024 * S,
        rCore: rOrbVal * 0.44,
        rRing1: rOrbVal + 0.042 * S,
        rRing2: rOrbVal + 0.068 * S,
        medW: 0.062 * S,
        medH: 0.062 * S,
        medD: 0.018 * S
    });

    const matSlate = makeMat('mat_orb_slate', 'stone_mineral', {
        color: pal.slate, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matLeather = makeMat('mat_orb_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matMetal = makeMat('mat_orb_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matTrim = makeMat('mat_orb_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matIce = makeMat('mat_orb_ice', 'primary_surface', {
        color: pal.ice, roughness: 0.14, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.35 : 0.08,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.08, nightEmissive: coreHex, nightEmissiveIntensity: 0.35
    });
    const matCore = makeMat('mat_orb_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.48,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.48, nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true, aoAxis: 'uniform'
    });
    registerMaterialEffect(matCore, {
        pulseHz: roleProfile.materialEffects.pulseHz || 1.2,
        pulseAmpRange: [0.38, 1.55]
    });
    const matGlass = makeMat('mat_orb_glass', 'glass_clear', {
        color: '#DDF6FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matRuneDecal = makeCanvasDecal('mat_orb_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#253244';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#7CE8FF';
        ctx.lineWidth = w * 0.04;
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
            ctx.stroke();
            const bx = cx + Math.cos(a) * r * 0.44;
            const by = cy + Math.sin(a) * r * 0.44;
            for (const sgn of [-1, 1]) {
                const ba = a + sgn * 0.72;
                ctx.beginPath();
                ctx.moveTo(bx, by);
                ctx.lineTo(bx + Math.cos(ba) * r * 0.18, by + Math.sin(ba) * r * 0.18);
                ctx.stroke();
            }
        }
        ctx.fillStyle = '#EEF8FF';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.25, metalness: 0.35,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.75 : 0.12,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.12, nightEmissive: coreHex, nightEmissiveIntensity: 0.75,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const glow = rHex(applied.accentColor, p.core);
        if (matByName.mat_orb_slate) matByName.mat_orb_slate.color.set(p.slate);
        if (matByName.mat_orb_leather) matByName.mat_orb_leather.color.set(p.leather);
        if (matByName.mat_orb_metal) matByName.mat_orb_metal.color.set(p.metal);
        if (matByName.mat_orb_trim) matByName.mat_orb_trim.color.set(p.trim);
        if (matByName.mat_orb_ice) {
            matByName.mat_orb_ice.color.set(p.ice);
            setDayEmissive(matByName.mat_orb_ice, glow, 0.08);
            setNightEmissive(matByName.mat_orb_ice, glow, 0.35);
        }
        if (matByName.mat_orb_core) {
            matByName.mat_orb_core.color.set(glow);
            setDayEmissive(matByName.mat_orb_core, glow, 0.48);
            setNightEmissive(matByName.mat_orb_core, glow, 1.55);
        }
        if (matByName.mat_orb_rune_decal) {
            setDayEmissive(matByName.mat_orb_rune_decal, glow, 0.12);
            setNightEmissive(matByName.mat_orb_rune_decal, glow, 0.75);
        }
    });

    // 1. Sculpted Nordic Slate Plinth & Forged Collar Base
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rBaseFoot, 0],
        [L.rBaseFoot, 0.022 * S],
        [L.rBaseFoot * 0.88, 0.036 * S],
        [L.rBaseWaist, L.baseH * 0.62],
        [L.rBaseTop, L.baseH * 0.88],
        [L.rBaseTop * 0.84, L.baseH],
        [0, L.baseH]
    ], 8)), 0.10);
    animGroup.add(markNamedPart(makeMesh('orb_slate_plinth', plinthGeo, matSlate)));
    plinthGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.010 * S],
        [L.rBaseTop * 1.06, L.baseH - 0.008 * S],
        [L.rBaseTop * 1.08, L.baseH + 0.014 * S],
        [L.rBaseTop * 0.90, L.baseH + 0.024 * S],
        [0, L.baseH + 0.014 * S]
    ], 16), 0.12);
    animGroup.add(markNamedPart(makeMesh('orb_forged_collar', collarGeo, matMetal)));
    collarGeo.dispose();

    const seatPadGeo = makeLatheProfile([
        [0, L.baseH + 0.010 * S],
        [L.rBaseTop * 0.78, L.baseH + 0.014 * S],
        [L.rBaseTop * 0.64, L.baseH + 0.032 * S],
        [0, L.baseH + 0.026 * S]
    ], 14);
    animGroup.add(makeMesh('orb_cradle_cushion', seatPadGeo, matLeather));
    seatPadGeo.dispose();

    // Front (+Z) & Rear (-Z) Nordic Medallion Plaques with Surface Decals
    for (const [tag, zSign, faceName] of [['front', 1, '+z'], ['rear', -1, '-z']]) {
        const medGeo = makeRoundedBox(L.medW, L.medH, L.medD, 0.006 * S, 2, 2.4);
        const medMesh = makeMesh(`orb_${tag}_medallion`, medGeo, matTrim);
        medMesh.position.set(0, L.baseH * 0.54, zSign * (L.rBaseWaist + L.medD * 0.25));
        animGroup.add(medMesh);
        medGeo.dispose();
        mountSurfaceDecal(`orb_${tag}_rune_decal`, medMesh, matRuneDecal, [L.medW * 0.78, L.medH * 0.78], {
            face: faceName, shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // 2. Four Curved Nordic Cradle Claws (strictly outside evalOrbR(y) across full vertical span)
    const evalOrbR = (y) => {
        const dy = y - L.orbCenterY;
        const sq = L.rOrb * L.rOrb - dy * dy;
        return sq > 0 ? Math.sqrt(sq) : 0;
    };
    const studGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const pts = [];
        const radii = [];
        const yBot = L.baseH * 0.76;
        const yTop = L.orbCenterY + L.rOrb * 0.22;
        for (let k = 0; k <= 7; k++) {
            const t = k / 7;
            const y = yBot + t * (yTop - yBot);
            const rBaseBlend = L.rBaseTop * 0.96 * (1 - t);
            const rOrbWrap = Math.max(evalOrbR(y) + 0.013 * S, L.rBaseTop * 0.78);
            const r = Math.max(rBaseBlend, rOrbWrap);
            pts.push([c * r, y, s * r]);
            radii.push((0.015 - 0.006 * t) * S);
        }
        const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, radii, 12, 6, { profile: 'strap', aspect: 1.45 }), 0.10);
        animGroup.add(makeMesh(`orb_cradle_claw_${i + 1}`, clawGeo, matMetal));
        clawGeo.dispose();

        const tipPt = pts[pts.length - 1];
        const tipStud = makeMesh(`orb_claw_rivet_${i + 1}`, studGeo, matTrim);
        tipStud.position.set(tipPt[0] * 1.02, tipPt[1], tipPt[2] * 1.02);
        animGroup.add(tipStud);

        const baseStud = makeMesh(`orb_base_rivet_${i + 1}`, studGeo, matTrim);
        baseStud.position.set(c * (L.rBaseTop * 1.05), L.baseH + 0.004 * S, s * (L.rBaseTop * 1.05));
        animGroup.add(baseStud);
    }
    studGeo.dispose();

    // 3. Outer Glacial Glass Orb & Polar Cap
    const orbProfile = [];
    const orbSteps = 14;
    for (let i = 0; i <= orbSteps; i++) {
        const phi = -Math.PI * 0.5 + (i / orbSteps) * Math.PI;
        const r = i === 0 || i === orbSteps ? 0 : Math.cos(phi) * L.rOrb;
        const y = L.orbCenterY + Math.sin(phi) * L.rOrb;
        orbProfile.push([r, y]);
    }
    const glassGeo = makeLatheProfile(orbProfile, 22);
    animGroup.add(markNamedPart(makeMesh('orb_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const polarCapY = L.orbCenterY + L.rOrb - 0.014 * S;
    const polarCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, polarCapY],
        [L.rOrb * 0.36, polarCapY],
        [L.rOrb * 0.32, polarCapY + 0.018 * S],
        [L.rOrb * 0.22, polarCapY + 0.028 * S],
        [0, polarCapY + 0.030 * S]
    ], 12), 0.12);
    animGroup.add(markNamedPart(makeMesh('orb_polar_cap', polarCapGeo, matMetal)));
    polarCapGeo.dispose();

    const eqBandY = L.orbCenterY - L.rOrb * 0.36;
    const rEq = evalOrbR(eqBandY) + 0.008 * S;
    const eqPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        eqPts.push([Math.cos(a) * rEq, eqBandY, Math.sin(a) * rEq]);
    }
    const eqGeo = bakeConvexEdgeHighlight(makeTaperedTube(eqPts, 0.007 * S, 20, 6, { closed: true, profile: 'd_trim' }), 0.10);
    animGroup.add(makeMesh('orb_cradle_band', eqGeo, matTrim));
    eqGeo.dispose();

    // 4. Articulated core_pivot (Faceted Glacial Heart Crystal + Radiating Snow-Star Spikes)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.orbCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.1 }
    });
    markNamedPart(corePivot);

    const heartGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.25],
        [L.rCore * 0.62, -L.rCore * 0.45],
        [L.rCore * 0.88, 0.04 * L.rCore],
        [L.rCore * 0.56, L.rCore * 0.62],
        [0, L.rCore * 1.32]
    ], 6)), 0.18);
    corePivot.add(markNamedPart(makeMesh('core_frost_heart', heartGeo, matCore, false)));
    heartGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rCore * 0.24, L.rCore * 0.22],
        [L.rCore * 0.16, L.rCore * 0.72],
        [0, L.rCore * 1.12]
    ], 5)), 0.16);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3;
        const spike = makeMesh(`core_star_spike_${i + 1}`, spikeGeo, matIce, false);
        spike.rotation.set(Math.PI * 0.5 + (i % 2 === 0 ? 0.22 : -0.22), 0, ang);
        spike.position.set(Math.sin(-ang) * L.rCore * 0.22, (i % 2 === 0 ? 0.06 : -0.06) * L.rCore, Math.cos(ang) * L.rCore * 0.22);
        corePivot.add(spike);
    }
    spikeGeo.dispose();

    // 5. Structural Option A: Counter-Rotating Orbiting Nordic Rune Rings
    if (hasRuneRings) {
        const ringSpecs = [
            { name: 'ring_1_pivot', r: L.rRing1, thick: 0.0082 * S, rot: [0.36, 0, 0.20], rpm: 18, mat: matTrim, nodes: 4 },
            { name: 'ring_2_pivot', r: L.rRing2, thick: 0.0072 * S, rot: [-0.24, 0, -0.42], rpm: -13, mat: matMetal, nodes: 4 }
        ];
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.015 * S], [0.011 * S, 0], [0, 0.015 * S]
        ], 5)), 0.15);

        for (const [idx, rs] of ringSpecs.entries()) {
            const rPivot = mountPivotAtLocal(rs.name, animGroup, [0, L.orbCenterY, 0], {
                role: 'vfx_spinner',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['y'],
                limitsDeg: { y: [-360, 360] },
                idleMotion: { spinRpm: rs.rpm, spinAxis: 'y' }
            });
            markNamedPart(rPivot);
            const rOff = makeOffsetGroup(rPivot, `${rs.name}_offset`, { rot: rs.rot });

            const ringPts = [];
            for (let k = 0; k < 28; k++) {
                const a = (k / 28) * Math.PI * 2;
                ringPts.push([Math.cos(a) * rs.r, 0, Math.sin(a) * rs.r]);
            }
            const ringGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, rs.thick, 28, 6, {
                closed: true, profile: 'd_trim', aspect: 1.35
            }), 0.12);
            rOff.add(markNamedPart(makeMesh(`orb_rune_ring_${idx + 1}`, ringGeo, rs.mat)));
            ringGeo.dispose();

            for (let n = 0; n < rs.nodes; n++) {
                const na = (n / rs.nodes) * Math.PI * 2 + idx * 0.4;
                const nx = Math.cos(na) * rs.r;
                const nz = Math.sin(na) * rs.r;
                const nodeGem = makeMesh(`orb_ring_${idx + 1}_gem_${n + 1}`, gemGeo, idx === 0 ? matCore : matIce, false);
                nodeGem.position.set(nx, 0, nz);
                nodeGem.rotation.y = -na;
                rOff.add(nodeGem);
            }
        }
        gemGeo.dispose();
    }

    // 6. Structural Option B: Sculpted Nordic Frost Crown & Braided Leather Base Wrap
    if (hasFrostCrown) {
        const crownBaseY = polarCapY + 0.020 * S;
        const crownRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rOrb * 0.16, crownBaseY - 0.004 * S],
            [L.rOrb * 0.30, crownBaseY - 0.002 * S],
            [L.rOrb * 0.28, crownBaseY + 0.014 * S],
            [L.rOrb * 0.16, crownBaseY + 0.014 * S]
        ], 10), 0.12);
        animGroup.add(makeMesh('orb_crown_bezel', crownRingGeo, matTrim));
        crownRingGeo.dispose();

        const centerSpireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [0.022 * S, 0.018 * S],
            [0.016 * S, 0.068 * S],
            [0, 0.105 * S]
        ], 6)), 0.18);
        const centerSpire = makeMesh('orb_crown_spire_center', centerSpireGeo, matIce);
        centerSpire.position.set(0, crownBaseY, 0);
        animGroup.add(markNamedPart(centerSpire));
        centerSpireGeo.dispose();

        const sideSpireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [0.015 * S, 0.012 * S],
            [0.011 * S, 0.044 * S],
            [0, 0.068 * S]
        ], 5)), 0.16);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const spire = makeMesh(`orb_crown_spire_${i + 1}`, sideSpireGeo, matIce);
            spire.position.set(Math.cos(ang) * L.rOrb * 0.18, crownBaseY, Math.sin(ang) * L.rOrb * 0.18);
            const tilt = 0.42 + (rand() - 0.5) * 0.08;
            spire.rotation.set(Math.sin(ang) * tilt, 0, -Math.cos(ang) * tilt);
            animGroup.add(spire);
        }
        sideSpireGeo.dispose();

        const wrapPts = [];
        const rWrap = L.rBaseWaist + 0.008 * S;
        for (let k = 0; k < 18; k++) {
            const a = (k / 18) * Math.PI * 2;
            wrapPts.push([Math.cos(a) * rWrap, L.baseH * 0.62, Math.sin(a) * rWrap]);
        }
        const wrapGeo = makeTaperedTube(wrapPts, 0.010 * S, 18, 6, { closed: true, profile: 'strap', aspect: 1.5 });
        animGroup.add(makeMesh('orb_plinth_leather_wrap', wrapGeo, matLeather));
        wrapGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.orbCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_skadi_frost_orb', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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