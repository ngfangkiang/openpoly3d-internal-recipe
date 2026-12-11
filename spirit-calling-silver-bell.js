// Asset: spirit_calling_silver_bell | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)
// Blueprint: Double-walled silver handbell, pendulum clapper, leather-wrapped handle, crescent spirit finial, optional halo & skinned ribbon.

export const meta = {
    id: 'spirit_calling_silver_bell',
    name: 'Spirit Calling Silver Bell',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'ritual_chime', 'energy_core'],
    sceneTags: ['bell', 'silver', 'spirit', 'relic', 'magic', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bellFlare: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasSpiritHalo: { type: 'boolean', group: 'structure', default: true },
        hasRitualRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Spectral Silver Bell',
            values: { rarity: 'legendary', accentColor: '', bellFlare: 1.0, hasSpiritHalo: true, hasRitualRibbon: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Apprentice Chime',
            values: { rarity: 'rare', accentColor: '', bellFlare: 0.85, hasSpiritHalo: false, hasRitualRibbon: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Sovereign Bell',
            values: { rarity: 'legendary', accentColor: '', bellFlare: 1.20, hasSpiritHalo: true, hasRitualRibbon: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Moonlit Spirit Call',
            values: { rarity: 'epic', accentColor: '#00E5FF', bellFlare: 1.05, hasSpiritHalo: true, hasRitualRibbon: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Violet Ash Bell',
            values: { rarity: 'epic', accentColor: '#A371F7', bellFlare: 1.15, hasSpiritHalo: false, hasRitualRibbon: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['spirit_ash_urn', 'moonlit_grimoire_tome', 'astral_lantern_relic', 'silver_warden_staff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferPropVfxRoleProfile, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeVolumetricShellPair, makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bellFlare = clamp(options.bellFlare, 0.85, 1.20, 1.0);
    const hasSpiritHalo = options.hasSpiritHalo !== undefined ? Boolean(options.hasSpiritHalo) : true;
    const hasRitualRibbon = options.hasRitualRibbon !== undefined ? Boolean(options.hasRitualRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, bellFlare, hasSpiritHalo, hasRitualRibbon, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { silver: '#C2CCD8', pewter: '#5A6372', trim: '#9AA8BA', grip: '#4A362C', ribbon: '#2F6FD6', spirit: '#6CE5FF' },
        epic: { silver: '#CBD4E2', pewter: '#4B4866', trim: '#C4A662', grip: '#3B2B44', ribbon: '#7D4CC8', spirit: '#A371F7' },
        legendary: { silver: '#DCE5F0', pewter: '#4E5668', trim: '#D8AE58', grip: '#443040', ribbon: '#2E66B8', spirit: '#7AF2FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const spiritHex = resolveHex(accentColor, pal.spirit);

    const L = strictLayout({
        S,
        bellH: 0.23 * S,
        wallT: 0.014 * S,
        rRim: 0.145 * bellFlare * S,
        rBow: 0.132 * bellFlare * S,
        rWaist: 0.088 * bellFlare * S,
        rShoulder: 0.094 * bellFlare * S,
        rNeck: 0.036 * S,
        handleH: 0.175 * S,
        rHandle: 0.023 * S,
        finialH: 0.105 * S,
        rMedallion: 0.032 * S,
        rHalo: (0.145 * bellFlare + 0.060) * S,
        collarY: 0.23 * S,
        handleTopY: 0.405 * S,
        finialCenterY: 0.460 * S
    });

    const matSilver = makeMat('mat_bell_silver', 'primary_surface', {
        color: pal.silver, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        weathering: 'subtle', aoMode: 'cool'
    });
    const matPewter = makeMat('mat_bell_pewter', 'metal_hardware', {
        color: pal.pewter, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_bell_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_bell_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matRibbon = makeMat('mat_bell_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSpiritCore = makeMat('mat_spirit_core', 'emissive_core', {
        color: spiritHex, roughness: 0.10, metalness: 0.12,
        emissive: spiritHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: spiritHex, dayEmissiveIntensity: 0.42,
        nightEmissive: spiritHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matSpiritHalo = makeMat('mat_spirit_halo', 'emissive_core', {
        color: spiritHex, roughness: 0.14, metalness: 0.05,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false,
        emissive: spiritHex, emissiveIntensity: nightMode ? 1.25 : 0.35,
        dayEmissive: spiritHex, dayEmissiveIntensity: 0.35,
        nightEmissive: spiritHex, nightEmissiveIntensity: 1.25, nightUseAccent: true,
        aoAxis: 'radial_y'
    });
    const matHaloRing = makeMat('mat_halo_ring', 'emissive_core', {
        color: spiritHex, roughness: 0.22, metalness: 0.32,
        emissive: spiritHex, emissiveIntensity: nightMode ? 1.35 : 0.38,
        dayEmissive: spiritHex, dayEmissiveIntensity: 0.38,
        nightEmissive: spiritHex, nightEmissiveIntensity: 1.35, nightUseAccent: true,
        aoAxis: 'radial_y'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.spirit);
        if (matByName.mat_bell_silver) matByName.mat_bell_silver.color.set(p.silver);
        if (matByName.mat_bell_pewter) matByName.mat_bell_pewter.color.set(p.pewter);
        if (matByName.mat_bell_trim) matByName.mat_bell_trim.color.set(p.trim);
        if (matByName.mat_bell_grip) matByName.mat_bell_grip.color.set(p.grip);
        if (matByName.mat_bell_ribbon) matByName.mat_bell_ribbon.color.set(p.ribbon);
        if (matByName.mat_spirit_core) {
            matByName.mat_spirit_core.color.set(g);
            setDayEmissive(matByName.mat_spirit_core, g, 0.42);
            setNightEmissive(matByName.mat_spirit_core, g, 1.55);
        }
        if (matByName.mat_spirit_halo) {
            matByName.mat_spirit_halo.color.set(g);
            setDayEmissive(matByName.mat_spirit_halo, g, 0.35);
            setNightEmissive(matByName.mat_spirit_halo, g, 1.25);
        }
        if (matByName.mat_halo_ring) {
            matByName.mat_halo_ring.color.set(g);
            setDayEmissive(matByName.mat_halo_ring, g, 0.38);
            setNightEmissive(matByName.mat_halo_ring, g, 1.35);
        }
    });

    const outerPts = [
        [L.rRim, 0.012 * S],
        [L.rBow, L.bellH * 0.16],
        [L.rWaist * 1.06, L.bellH * 0.34],
        [L.rWaist, L.bellH * 0.54],
        [L.rShoulder, L.bellH * 0.80],
        [L.rShoulder * 0.72, L.bellH * 0.93],
        [L.rNeck * 1.12, L.bellH]
    ];

    const evalBellOuterR = (y) => {
        if (y <= outerPts[0][1]) return outerPts[0][0];
        for (let i = 0; i < outerPts.length - 1; i++) {
            const [r0, y0] = outerPts[i];
            const [r1, y1] = outerPts[i + 1];
            if (y <= y1) {
                const t = (y - y0) / Math.max(1e-5, y1 - y0);
                return r0 + (r1 - r0) * t;
            }
        }
        return outerPts[outerPts.length - 1][0];
    };

    const bellProfile = [
        [0, L.bellH - 0.026 * S],
        [L.rShoulder * 0.62, L.bellH - 0.032 * S],
        [L.rShoulder - L.wallT, L.bellH * 0.78],
        [L.rWaist - L.wallT, L.bellH * 0.52],
        [L.rBow - L.wallT, L.bellH * 0.16],
        [L.rRim - L.wallT, 0.014 * S],
        [L.rRim - L.wallT * 0.45, 0],
        ...outerPts,
        [0, L.bellH]
    ];
    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile(bellProfile, 24), 0.12);
    animGroup.add(markNamedPart(makeMesh('bell_dome_body', bellGeo, matSilver)));
    bellGeo.dispose();

    const rimBandY = L.bellH * 0.10;
    const rRimBand = evalBellOuterR(rimBandY);
    const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rRimBand - 0.004 * S, rimBandY - 0.010 * S],
        [rRimBand + 0.008 * S, rimBandY - 0.006 * S],
        [rRimBand + 0.008 * S, rimBandY + 0.006 * S],
        [rRimBand - 0.004 * S, rimBandY + 0.010 * S]
    ], 24), 0.14);
    animGroup.add(makeMesh('bell_rim_trim_band', rimBandGeo, matTrim));
    rimBandGeo.dispose();

    const waistBandY = L.bellH * 0.78;
    const rWaistBand = evalBellOuterR(waistBandY);
    const waistBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rWaistBand - 0.004 * S, waistBandY - 0.009 * S],
        [rWaistBand + 0.009 * S, waistBandY - 0.004 * S],
        [rWaistBand + 0.009 * S, waistBandY + 0.005 * S],
        [rWaistBand - 0.005 * S, waistBandY + 0.009 * S]
    ], 22), 0.14);
    animGroup.add(makeMesh('bell_shoulder_band', waistBandGeo, matPewter));
    waistBandGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.collarY - 0.008 * S],
        [L.rNeck * 1.48, L.collarY - 0.004 * S],
        [L.rNeck * 1.56, L.collarY + 0.014 * S],
        [L.rNeck * 1.18, L.collarY + 0.032 * S],
        [L.rNeck * 0.96, L.collarY + 0.044 * S],
        [0, L.collarY + 0.044 * S]
    ], 18), 0.14);
    animGroup.add(markNamedPart(makeMesh('bell_lotus_collar', collarGeo, matTrim)));
    collarGeo.dispose();

    const petalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.030 * S, 0.010 * S, 0.004 * S, 2, 2.4, 0.65), 0.12);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3 + Math.PI / 6;
        const rPet = L.rNeck * 1.38;
        const pet = makeMesh(`bell_lotus_petal_${i + 1}`, petalGeo, matSilver);
        pet.position.set(Math.cos(ang) * rPet, L.collarY + 0.012 * S, Math.sin(ang) * rPet);
        pet.rotation.set(0, -ang + Math.PI * 0.5, 0);
        pet.rotateX(0.32);
        animGroup.add(pet);
    }
    petalGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const ribPts = [];
        for (let k = 0; k <= 7; k++) {
            const y = rimBandY + (k / 7) * (L.bellH * 0.94 - rimBandY);
            const r = evalBellOuterR(y) + 0.0045 * S;
            ribPts.push([c * r, y, s * r]);
        }
        const ribGeo = makeTaperedTube(ribPts, [0.007 * S, 0.006 * S, 0.0055 * S, 0.0065 * S], 12, 6, { profile: 'strap' });
        animGroup.add(makeMesh(`bell_filigree_rib_${i + 1}`, ribGeo, matPewter));
        ribGeo.dispose();
    }

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) * 0.25;
        const rStud = rWaistBand + 0.0085 * S;
        const stud = makeMesh(`bell_shoulder_rivet_${i + 1}`, rivetGeo, matTrim);
        stud.position.set(Math.cos(ang) * rStud, waistBandY, Math.sin(ang) * rStud);
        animGroup.add(stud);
    }
    rivetGeo.dispose();

    const runeDecalMat = makeCanvasDecal('mat_bell_rune_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.45;
        ctx2d.fillStyle = '#2B3140';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = spiritHex;
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.62, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = spiritHex;
        ctx2d.beginPath();
        for (let k = 0; k < 8; k++) {
            const a = (k * Math.PI) / 4 - Math.PI * 0.5;
            const rr = k % 2 === 0 ? rad * 0.56 : rad * 0.22;
            const px = cx + Math.cos(a) * rr;
            const py = cy + Math.sin(a) * rr;
            if (k === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.24, metalness: 0.25,
        emissive: spiritHex, emissiveIntensity: nightMode ? 1.15 : 0.25,
        dayEmissive: spiritHex, dayEmissiveIntensity: 0.25,
        nightEmissive: spiritHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const medY = L.bellH * 0.48;
    const medR = evalBellOuterR(medY);
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rMedallion, 0], [L.rMedallion * 1.06, 0.008 * S],
        [L.rMedallion * 0.94, 0.015 * S], [0, 0.015 * S]
    ], 16), 0.14);
    for (const [tag, sz, face] of [['front', 1, '+z'], ['back', -1, '-z']]) {
        const med = markNamedPart(makeMesh(`bell_medallion_${tag}`, medGeo, matPewter));
        med.position.set(0, medY, sz * (medR - 0.003 * S));
        med.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        animGroup.add(med);
        mountSurfaceDecal(`bell_rune_decal_${tag}`, med, runeDecalMat, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
            face, shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }
    medGeo.dispose();

    const clapperPivot = markNamedPart(mountPivotAtLocal('clapper_pivot', animGroup, [0, L.bellH - 0.028 * S, 0], {
        role: 'pendulum_clapper', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-20, 20], z: [-20, 20] },
        idleMotion: { swayAmpDeg: 7, swayHz: 1.8 }
    }));
    const clapperLen = L.bellH - 0.072 * S;
    const clapperStemGeo = makeLatheProfile([
        [0, 0.008 * S], [0.010 * S, 0.008 * S], [0.007 * S, -clapperLen * 0.72],
        [0.013 * S, -clapperLen], [0, -clapperLen]
    ], 10);
    clapperPivot.add(makeMesh('clapper_stem', clapperStemGeo, matPewter));
    clapperStemGeo.dispose();

    const strikerGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.024 * S, 0)), 0.14);
    const striker = makeMesh('clapper_striker_orb', strikerGeo, matSilver);
    striker.position.set(0, -clapperLen - 0.014 * S, 0);
    clapperPivot.add(striker);
    strikerGeo.dispose();

    const clapperGemGeo = new THREE.TorusGeometry(0.022 * S, 0.0045 * S, 6, 14);
    const clapperGem = makeMesh('clapper_spirit_band', clapperGemGeo, matSpiritCore, false);
    clapperGem.position.set(0, -clapperLen - 0.014 * S, 0);
    clapperGem.rotation.x = Math.PI * 0.5;
    clapperPivot.add(clapperGem);
    clapperGemGeo.dispose();

    const handleShaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.collarY + 0.032 * S],
        [L.rHandle * 1.18, L.collarY + 0.036 * S],
        [L.rHandle * 0.92, L.collarY + L.handleH * 0.35],
        [L.rHandle * 1.12, L.collarY + L.handleH * 0.68],
        [L.rHandle * 0.96, L.handleTopY - 0.014 * S],
        [L.rHandle * 1.48, L.handleTopY],
        [L.rHandle * 1.32, L.handleTopY + 0.016 * S],
        [0, L.handleTopY + 0.018 * S]
    ], 16), 0.12);
    animGroup.add(markNamedPart(makeMesh('bell_handle_shaft', handleShaftGeo, matSilver)));
    handleShaftGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(
        (y, t) => L.rHandle * (0.94 + 0.16 * Math.sin(t * Math.PI)),
        L.collarY + 0.048 * S, L.handleTopY - 0.022 * S,
        { turns: 4.5, samples: 40, thickness: 0.005 * S, width: 0.014 * S, embed: 0.0018 * S, profile: 'strap' }
    );
    animGroup.add(markNamedPart(makeMesh('bell_handle_leather_wrap', gripWrapGeo, matGrip)));
    gripWrapGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rHandle * 1.0, 0], [L.rHandle * 1.56, 0.005 * S],
        [L.rHandle * 1.56, 0.016 * S], [L.rHandle * 1.0, 0.021 * S]
    ], 16), 0.14);
    const bolsterTop = makeMesh('bell_handle_bolster_top', bolsterGeo, matTrim);
    bolsterTop.position.set(0, L.handleTopY - 0.008 * S, 0);
    animGroup.add(bolsterTop);
    bolsterGeo.dispose();

    for (const sx of [-1, 1]) {
        const archPts = [
            [sx * 0.018 * S, L.handleTopY + 0.006 * S, 0],
            [sx * 0.052 * S, L.handleTopY + 0.036 * S, 0],
            [sx * 0.056 * S, L.finialCenterY + 0.018 * S, 0],
            [sx * 0.026 * S, L.finialCenterY + 0.052 * S, 0],
            [sx * 0.009 * S, L.finialCenterY + 0.064 * S, 0]
        ];
        const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, [0.012 * S, 0.011 * S, 0.009 * S, 0.005 * S], 14, 8, { profile: 'd_trim' }), 0.14);
        animGroup.add(makeMesh(`bell_finial_arch_${sx > 0 ? 'l' : 'r'}`, archGeo, matSilver));
        archGeo.dispose();
    }

    const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.finialCenterY + 0.048 * S],
        [0.010 * S, L.finialCenterY + 0.056 * S],
        [0.004 * S, L.finialCenterY + 0.088 * S],
        [0, L.finialCenterY + 0.094 * S]
    ], 8), 0.16);
    const spire = makeMesh('bell_finial_lunar_spire', spireGeo, matTrim);
    spire.position.set(0.014 * S, 0, 0);
    spire.rotation.z = -0.14;
    animGroup.add(spire);
    spireGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.finialCenterY + 0.006 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.4 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)), 0.14);
    const coreShell = makeVolumetricShellPair('spirit_core_crystal', coreGeo, matSpiritCore, matSpiritHalo, {
        coreScale: 0.72, gltfSafeOpaqueCore: true
    });
    coreShell.coreMesh.userData.allowFloat = true;
    coreShell.haloMesh.userData.allowFloat = true;
    corePivot.add(coreShell.group);
    coreGeo.dispose();

    if (hasSpiritHalo) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bellH * 0.56, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.1 }
        }));
        const haloTilt = makeOffsetGroup(ring1Pivot, 'spirit_halo_tilt', { rot: [0.22, 0, -0.14] });
        const haloGeo = new THREE.TorusGeometry(L.rHalo, 0.006 * S, 8, 32);
        const haloRing = makeMesh('spirit_orbit_halo', haloGeo, matHaloRing, false);
        haloRing.rotation.x = Math.PI * 0.5;
        haloRing.userData.allowFloat = true;
        haloTilt.add(haloRing);
        haloGeo.dispose();

        const wispGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)), 0.12);
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + 0.35;
            const wisp = makeMesh(`spirit_orbit_wisp_${i + 1}`, wispGeo, matSpiritCore, false);
            wisp.position.set(Math.cos(a) * L.rHalo, (i % 2 === 0 ? 1 : -1) * 0.014 * S, Math.sin(a) * L.rHalo);
            wisp.scale.set(0.85, 1.35, 0.85);
            wisp.userData.allowFloat = true;
            haloTilt.add(wisp);
        }
        wispGeo.dispose();
    }

    if (hasRitualRibbon) {
        const tieRingGeo = new THREE.TorusGeometry(0.014 * S, 0.0038 * S, 6, 12);
        const tieRing = makeMesh('bell_ribbon_ring', tieRingGeo, matTrim);
        tieRing.position.set(L.rNeck * 1.48, L.collarY + 0.022 * S, 0);
        tieRing.rotation.y = Math.PI * 0.5;
        animGroup.add(tieRing);
        tieRingGeo.dispose();

        const ribbonAnchorX = L.rNeck * 1.58;
        const ribbonAnchorY = L.collarY + 0.018 * S;
        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [ribbonAnchorX, ribbonAnchorY, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-35, 35], z: [-25, 45] }
        }));
        const y1 = L.bellH * 0.72;
        const y2 = L.bellH * 0.42;
        const y3 = 0.068 * S;
        const ribbonPts = [
            [0, 0, 0],
            [Math.max(0.052 * S, evalBellOuterR(y1) + 0.022 * S - ribbonAnchorX), y1 - ribbonAnchorY, 0.006 * S],
            [Math.max(0.068 * S, evalBellOuterR(y2) + 0.024 * S - ribbonAnchorX), y2 - ribbonAnchorY, 0.012 * S],
            [Math.max(0.112 * S, evalBellOuterR(y3) + 0.026 * S - ribbonAnchorX), y3 - ribbonAnchorY, 0.016 * S]
        ];
        const tassel = makeSkinnedTube('bell_ritual_ribbon', ribbonPts, [0.012 * S, 0.018 * S, 0.020 * S, 0.009 * S], matRibbon, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-30, 30], z: [-25, 35] } });
        }
        const beadGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
        const charmBead = makeMesh('bell_ribbon_charm', beadGeo, matTrim);
        charmBead.position.set(tassel.tipLocalPos[0], tassel.tipLocalPos[1], tassel.tipLocalPos[2]);
        tassel.tipBone.add(charmBead);
        beadGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bellH * 0.65, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('vfx_origin', animGroup, [0, L.finialCenterY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_bell_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}