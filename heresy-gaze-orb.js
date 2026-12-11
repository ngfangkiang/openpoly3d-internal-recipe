// Asset: heresy_gaze_orb | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Forbidden dark-fantasy relic orb: sculpted gothic plinth, clawed cradle, opaque abyssal eye inside crystal shell, orbiting seal rings & spiked crown arch.

export const meta = {
    id: 'heresy_gaze_orb',
    name: 'Heresy Gaze Orb',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'arcane_relic'],
    sceneTags: ['orb', 'relic', 'heresy', 'eye', 'dark_fantasy', 'arcane', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'heretic', options: ['cursed', 'heretic', 'abyssal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        orbRadiusRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasSealRings: { type: 'boolean', group: 'structure', default: true },
        hasCrownArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heretic Gaze Relic', values: { rarity: 'heretic', accentColor: '', orbRadiusRatio: 1.0, hasSealRings: true, hasCrownArch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cursed Pocket Eye', values: { rarity: 'cursed', accentColor: '', orbRadiusRatio: 0.85, hasSealRings: false, hasCrownArch: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Abyssal Sovereign', values: { rarity: 'abyssal', accentColor: '', orbRadiusRatio: 1.15, hasSealRings: true, hasCrownArch: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Awakened Midnight Gaze', values: { rarity: 'heretic', accentColor: '#FF3B6B', orbRadiusRatio: 1.05, hasSealRings: true, hasCrownArch: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Astrolabe Void Orb', values: { rarity: 'abyssal', accentColor: '#00E5FF', orbRadiusRatio: 0.95, hasSealRings: true, hasCrownArch: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['obsidian_heresy_altar', 'abyssal_grimoire_tome', 'cursed_censer_flail', 'crimson_seal_vortex'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        mountPivotAtLocal, makeOffsetGroup, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['cursed', 'heretic', 'abyssal'], 'heretic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const orbRadiusRatio = clamp(options.orbRadiusRatio, 0.85, 1.15, 1.0);
    const hasSealRings = options.hasSealRings !== undefined ? Boolean(options.hasSealRings) : true;
    const hasCrownArch = options.hasCrownArch !== undefined ? Boolean(options.hasCrownArch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ rarity, accentColor, orbRadiusRatio, hasSealRings, hasCrownArch, nightMode, scale: S });

    const rarityMap = { cursed: 'rare', heretic: 'epic', abyssal: 'legendary' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: rarityMap[rarity] || 'epic'
    });

    const PALETTES = {
        cursed: { stone: '#4A4E59', iron: '#353A44', brass: '#B68F4C', sclera: '#E9DFD3', iris: '#FF7A29', glow: '#FF9E2C' },
        heretic: { stone: '#3D3B48', iron: '#2E313B', brass: '#CFA049', sclera: '#EFE5DC', iris: '#E62E5C', glow: '#FF3B6B' },
        abyssal: { stone: '#2E3442', iron: '#252B36', brass: '#C79B52', sclera: '#DCE6F2', iris: '#8C4DFF', glow: '#B36BFF' }
    };
    const pal = PALETTES[rarity] || PALETTES.heretic;
    const irisHex = resolveHex(accentColor, pal.iris);
    const glowHex = resolveHex(accentColor, pal.glow);

    const rOrb = 0.112 * orbRadiusRatio * S;
    const pedH = 0.155 * S;
    const L = strictLayout({
        S,
        rOrb,
        rInnerEye: rOrb * 0.78,
        pedH,
        rBase: 0.132 * S,
        rPedMid: 0.096 * S,
        rPedTop: 0.106 * S,
        orbCenterY: pedH + rOrb + 0.022 * S,
        rRing1In: rOrb + 0.032 * S,
        rRing1Out: rOrb + 0.044 * S,
        rRing2In: rOrb + 0.056 * S,
        rRing2Out: rOrb + 0.068 * S,
        rArch: rOrb + 0.092 * S,
        rStud: 0.0085 * S,
        rGem: 0.0115 * S,
        hasSealRings,
        hasCrownArch
    });

    const matStone = makeMat('mat_orb_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_orb_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matBrass = makeMat('mat_orb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRingBrass = makeMat('mat_orb_ring_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matSclera = makeMat('mat_orb_sclera', 'organic_skin', {
        color: pal.sclera, roughness: 0.24, metalness: 0.04, aoMode: 'warm', aoAxis: 'radial'
    });
    const matPupil = makeMat('mat_orb_pupil', 'secondary_trim', {
        color: '#120E17', roughness: 0.14, metalness: 0.12
    });
    const matCatchlight = makeMat('mat_orb_catchlight', 'glass_clear', {
        color: '#FFF8F0', roughness: 0.08, metalness: 0.10
    });
    const matIris = makeMat('mat_orb_iris', 'emissive_core', {
        color: irisHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matGem = makeMat('mat_orb_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matCrystal = makeMat('mat_orb_crystal', 'glass_clear', {
        color: '#D6CCFF', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });

    const decalSigil = makeCanvasDecal('decal_heresy_sigil', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#1E1A26';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#CFA049';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FF3B6B';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.62, cy);
        ctx.quadraticCurveTo(cx, cy - r * 0.46, cx + r * 0.62, cy);
        ctx.quadraticCurveTo(cx, cy + r * 0.46, cx - r * 0.62, cy);
        ctx.stroke();
        ctx.fillStyle = '#FF3B6B';
        ctx.beginPath();
        ctx.ellipse(cx, cy, r * 0.12, r * 0.28, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx - r * 0.10, cy - r * 0.10, r * 0.06, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.22,
        dayEmissive: '#FF3B6B', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FF3B6B', nightEmissiveIntensity: 0.72,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.heretic;
        const iHex = rHex(applied.accentColor, p.iris);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_orb_stone) matByName.mat_orb_stone.color.set(p.stone);
        if (matByName.mat_orb_iron) matByName.mat_orb_iron.color.set(p.iron);
        if (matByName.mat_orb_brass) matByName.mat_orb_brass.color.set(p.brass);
        if (matByName.mat_orb_ring_brass) matByName.mat_orb_ring_brass.color.set(p.brass);
        if (matByName.mat_orb_sclera) matByName.mat_orb_sclera.color.set(p.sclera);
        if (matByName.mat_orb_iris) {
            matByName.mat_orb_iris.color.set(iHex);
            setDayEmissive(matByName.mat_orb_iris, gHex, 0.45);
            setNightEmissive(matByName.mat_orb_iris, gHex, 1.45);
        }
        if (matByName.mat_orb_gem) {
            matByName.mat_orb_gem.color.set(gHex);
            setDayEmissive(matByName.mat_orb_gem, gHex, 0.30);
            setNightEmissive(matByName.mat_orb_gem, gHex, 1.35);
        }
        if (matByName.decal_heresy_sigil) {
            setDayEmissive(matByName.decal_heresy_sigil, gHex, 0.18);
            setNightEmissive(matByName.decal_heresy_sigil, gHex, 0.72);
        }
    });

    const evalOrbRAtY = (y) => {
        const dy = y - L.orbCenterY;
        const sq = L.rOrb * L.rOrb - dy * dy;
        return sq > 0 ? Math.sqrt(sq) : 0;
    };

    // ---- 1. Primary Pedestal Plinth & Ornate Collar ----
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase, 0.024 * S],
        [L.rBase * 0.90, 0.036 * S],
        [L.rBase * 0.84, 0.044 * S],
        [L.rPedMid, 0.082 * S],
        [L.rPedMid * 0.88, 0.118 * S],
        [L.rPedTop, L.pedH - 0.014 * S],
        [L.rPedTop * 0.92, L.pedH],
        [0, L.pedH]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('orb_pedestal_plinth', plinthGeo, matStone)));
    plinthGeo.dispose();

    const baseTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBase * 0.92, 0.018 * S],
        [L.rBase * 1.03, 0.022 * S],
        [L.rBase * 1.03, 0.036 * S],
        [L.rBase * 0.88, 0.040 * S],
        [L.rBase * 0.92, 0.018 * S]
    ], 12));
    animGroup.add(makeMesh('orb_base_iron_band', baseTrimGeo, matIron));
    baseTrimGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.pedH - 0.022 * S],
        [L.rPedTop * 1.06, L.pedH - 0.022 * S],
        [L.rPedTop * 1.10, L.pedH - 0.008 * S],
        [L.rPedTop * 1.02, L.pedH + 0.012 * S],
        [L.rPedTop * 0.72, L.pedH + 0.014 * S],
        [0, L.pedH + 0.002 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('orb_pedestal_collar', collarGeo, matBrass)));
    collarGeo.dispose();

    // Front circular sigil medallion + decal (+Z)
    const medRadius = 0.034 * S;
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S], [medRadius * 1.05, -0.012 * S], [medRadius * 1.05, 0.004 * S],
        [medRadius * 0.92, 0.010 * S], [0, 0.010 * S]
    ], 16));
    medGeo.rotateX(Math.PI * 0.5);
    const frontMedallion = markNamedPart(makeMesh('orb_front_medallion', medGeo, matBrass));
    frontMedallion.position.set(0, 0.078 * S, L.rPedMid + 0.006 * S);
    animGroup.add(frontMedallion);
    medGeo.dispose();

    const sigilSize = medRadius * 1.62;
    mountSurfaceDecal('orb_front_sigil_decal', frontMedallion, decalSigil, [sigilSize, sigilSize], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Rear reliquary lock plate & clasp (-Z for back_34 detail)
    const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.064 * S, 0.018 * S, 0.005 * S, 2, 2.3));
    const rearPlate = markNamedPart(makeMesh('orb_rear_lock_plate', rearPlateGeo, matIron));
    rearPlate.position.set(0, 0.078 * S, -(L.rPedMid + 0.004 * S));
    animGroup.add(rearPlate);
    rearPlateGeo.dispose();

    const rearClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.034 * S, 0.014 * S, 0.004 * S, 2, 2.3));
    const rearClasp = makeMesh('orb_rear_lock_clasp', rearClaspGeo, matBrass);
    rearClasp.position.set(0, 0.078 * S, -(L.rPedMid + 0.014 * S));
    animGroup.add(rearClasp);
    rearClaspGeo.dispose();

    // Base rivets & cardinal studs
    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const stud = makeMesh(`orb_base_rivet_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(a) * L.rBase * 0.99, 0.029 * S, Math.sin(a) * L.rBase * 0.99);
        animGroup.add(stud);
    }

    // ---- 2. Four Curved Taloned Cradle Claws (strictly outside evalOrbRAtY + 0.010 * S) ----
    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const clawPts = [];
        const clawRadii = [];
        const yBot = L.pedH - 0.016 * S;
        const yTop = L.orbCenterY + L.rOrb * 0.26;
        const steps = 6;
        for (let k = 0; k <= steps; k++) {
            const t = k / steps;
            const y = yBot + (yTop - yBot) * t;
            const orbR = evalOrbRAtY(y);
            const rBaseBlend = L.rPedTop * (0.86 + 0.16 * Math.sin(t * Math.PI));
            const rTarget = k === 0 ? L.rPedTop * 0.84 : Math.max(rBaseBlend, orbR + 0.012 * S);
            clawPts.push([ca * rTarget, y, sa * rTarget]);
            clawRadii.push((0.0135 - 0.0075 * t) * S);
        }
        const clawGeo = makeTaperedTube(clawPts, clawRadii, 12, 6, { profile: 'd_trim' });
        animGroup.add(markNamedPart(makeMesh(`orb_cradle_claw_${i + 1}`, clawGeo, matIron)));
        clawGeo.dispose();

        const knuckle = makeMesh(`orb_claw_knuckle_${i + 1}`, studGeo, matBrass);
        knuckle.position.set(clawPts[2][0] * 1.03, clawPts[2][1], clawPts[2][2] * 1.03);
        animGroup.add(knuckle);

        const tipGem = makeMesh(`orb_claw_tip_gem_${i + 1}`, gemGeo, matGem, false);
        tipGem.position.set(clawPts[steps][0], clawPts[steps][1] + 0.005 * S, clawPts[steps][2]);
        tipGem.scale.setScalar(0.75);
        animGroup.add(tipGem);
    }

    // ---- 3. Hero Energy Core & Abyssal Gaze Eye (`core_pivot`) ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.orbCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'y'],
        limitsDeg: { x: [-20, 20], y: [-35, 35] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.65 }
    });

    // Opaque inner eyeball (zero double-transparent Z-sort risk)
    const scleraGeo = new THREE.SphereGeometry(L.rInnerEye, 20, 16);
    corePivot.add(markNamedPart(makeMesh('orb_eye_sclera', scleraGeo, matSclera)));
    scleraGeo.dispose();

    // Glowing recessed iris cap facing +Z
    const rIris = L.rInnerEye * 0.56;
    const irisGeo = makeLatheProfile([
        [0, 0], [rIris, 0], [rIris * 0.94, 0.014 * S], [0, 0.018 * S]
    ], 18);
    irisGeo.rotateX(Math.PI * 0.5);
    const irisMesh = markNamedPart(makeMesh('orb_eye_iris', irisGeo, matIris, false));
    irisMesh.position.set(0, 0, L.rInnerEye * 0.84);
    corePivot.add(irisMesh);
    irisGeo.dispose();

    // Vertical slit heresy pupil
    const pupilGeo = makeRoundedBox(rIris * 0.24, rIris * 1.48, 0.014 * S, 0.004 * S, 2, 2.4);
    const pupilMesh = markNamedPart(makeMesh('orb_eye_pupil', pupilGeo, matPupil, false));
    pupilMesh.position.set(0, 0, L.rInnerEye * 0.84 + 0.015 * S);
    corePivot.add(pupilMesh);
    pupilGeo.dispose();

    // Specular anime catchlight
    const catchGeo = new THREE.SphereGeometry(rIris * 0.14, 8, 6);
    const catchMesh = makeMesh('orb_eye_catchlight', catchGeo, matCatchlight, false);
    catchMesh.position.set(-rIris * 0.26, rIris * 0.24, L.rInnerEye * 0.84 + 0.018 * S);
    corePivot.add(catchMesh);
    catchGeo.dispose();

    // Sculpted upper & lower arcane eyelid rims wrapping the inner sclera
    for (const [tag, signY] of [['upper', 1], ['lower', -1]]) {
        const lidPts = [];
        for (let k = -4; k <= 4; k++) {
            const a = (k / 4) * 0.82;
            const rLid = L.rInnerEye + 0.005 * S;
            const yArc = signY * (0.022 * S + Math.cos(a) * L.rInnerEye * 0.34);
            lidPts.push([Math.sin(a) * rLid, yArc, Math.cos(a) * rLid]);
        }
        const lidGeo = makeTaperedTube(lidPts, [0.004 * S, 0.009 * S, 0.011 * S, 0.009 * S, 0.004 * S], 12, 6, { profile: 'd_trim' });
        corePivot.add(makeMesh(`orb_eye_lid_${tag}`, lidGeo, matBrass));
        lidGeo.dispose();
    }

    // Rear obsidian rune crest on back of inner eyeball (-Z detail)
    const rearIrisGeo = makeFaceted(new THREE.OctahedronGeometry(L.rInnerEye * 0.26, 0));
    const rearIris = makeMesh('orb_eye_rear_sigil', rearIrisGeo, matGem, false);
    rearIris.position.set(0, 0, -(L.rInnerEye * 0.90));
    rearIris.scale.set(1.0, 1.35, 0.45);
    corePivot.add(rearIris);
    rearIrisGeo.dispose();

    // Floating arcane energy motes inside crystal shell
    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.008 * S, 0));
    for (const [mi, mx, my, mz] of [
        [1, 0.068, 0.052, 0.025],
        [2, -0.072, 0.044, -0.022],
        [3, 0.056, -0.054, -0.040],
        [4, -0.052, -0.046, 0.048]
    ]) {
        const mote = makeMesh(`orb_inner_mote_${mi}`, moteGeo, matGem, false);
        const dir = new THREE.Vector3(mx, my, mz).normalize();
        const rMote = (L.rInnerEye + L.rOrb) * 0.50;
        mote.position.copy(dir.multiplyScalar(rMote));
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    // Outer translucent crystal orb shell
    const crystalGeo = new THREE.SphereGeometry(L.rOrb, 22, 18);
    corePivot.add(markNamedPart(makeMesh('orb_crystal_shell', crystalGeo, matCrystal, false)));
    crystalGeo.dispose();

    // ---- 4. Dual Orbiting Astrolabe Seal Rings (`hasSealRings`) ----
    if (L.hasSealRings) {
        const buildSealRing = (idx, rIn, rOut, halfH, rotXYZ, spinRpm) => {
            const pivot = mountPivotAtLocal(`ring_${idx}_pivot`, animGroup, [0, L.orbCenterY, 0], {
                role: 'vfx_spinner',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['y'],
                limitsDeg: { y: [-360, 360] },
                idleMotion: { spinRpm, spinAxis: 'y' }
            });
            const offsetGrp = makeOffsetGroup(pivot, `ring_${idx}_offset`, { rot: rotXYZ });
            const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [rIn, -halfH], [rOut, -halfH], [rOut, halfH], [rIn, halfH], [rIn, -halfH]
            ], 24));
            const ringMesh = markNamedPart(makeMesh(`orb_seal_ring_${idx}`, ringGeo, matRingBrass));
            ringMesh.userData.allowFloat = true;
            offsetGrp.add(ringMesh);
            ringGeo.dispose();

            for (let k = 0; k < 4; k++) {
                const a = (k * Math.PI) * 0.5;
                const isGem = k % 2 === 0;
                const node = makeMesh(
                    `orb_ring_${idx}_${isGem ? 'gem' : 'stud'}_${k + 1}`,
                    isGem ? gemGeo : studGeo,
                    isGem ? matGem : matIron,
                    !isGem
                );
                node.position.set(Math.cos(a) * (rOut + 0.004 * S), 0, Math.sin(a) * (rOut + 0.004 * S));
                if (isGem) node.scale.setScalar(0.82);
                node.userData.allowFloat = true;
                offsetGrp.add(node);
            }
        };

        buildSealRing(1, L.rRing1In, L.rRing1Out, 0.0065 * S, [0.42, 0.18, 0.22], 16);
        buildSealRing(2, L.rRing2In, L.rRing2Out, 0.0055 * S, [-0.36, -0.26, -0.32], -12);
    }

    // ---- 5. Gothic Spiked Crown Halo Arch (`hasCrownArch`, clears outer ring cleanly) ----
    if (L.hasCrownArch) {
        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const archPts = [
                [sgn * L.rPedTop * 0.86, L.pedH - 0.012 * S, -0.018 * S],
                [sgn * (L.rArch * 0.88), L.pedH + 0.052 * S, -0.022 * S],
                [sgn * L.rArch, L.orbCenterY, -0.020 * S],
                [sgn * (L.rArch * 0.82), L.orbCenterY + L.rArch * 0.72, -0.014 * S],
                [0, L.orbCenterY + L.rArch + 0.026 * S, -0.006 * S]
            ];
            const archGeo = makeTaperedTube(archPts, [0.014 * S, 0.012 * S, 0.011 * S, 0.009 * S, 0.007 * S], 14, 6, { profile: 'd_trim' });
            animGroup.add(markNamedPart(makeMesh(`orb_crown_arch_${sideTag}`, archGeo, matIron)));
            archGeo.dispose();

            // Outer Gothic horn spikes along arch flank
            for (const [si, ptIdx, lenMul] of [[1, 2, 1.0], [2, 3, 0.82]]) {
                const p0 = archPts[ptIdx];
                const spikeGeo = makeLatheProfile([
                    [0, 0], [0.0085 * S * lenMul, 0], [0.003 * S, 0.032 * S * lenMul], [0, 0.040 * S * lenMul]
                ], 8);
                const spike = makeMesh(`orb_arch_spike_${sideTag}_${si}`, spikeGeo, matBrass);
                spike.position.set(p0[0], p0[1], p0[2]);
                spike.rotation.z = -sgn * (ptIdx === 2 ? 1.18 : 0.72);
                animGroup.add(spike);
                spikeGeo.dispose();
            }
        }

        // Apex finial spire & heresy gem
        const apexY = L.orbCenterY + L.rArch + 0.020 * S;
        const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.022 * S, 0.006 * S], [0.016 * S, 0.022 * S], [0.008 * S, 0.044 * S], [0, 0.062 * S]
        ], 8));
        const finial = markNamedPart(makeMesh('orb_crown_finial', finialGeo, matBrass));
        finial.position.set(0, apexY, -0.006 * S);
        animGroup.add(finial);
        finialGeo.dispose();

        const apexGem = makeMesh('orb_crown_apex_gem', gemGeo, matGem, false);
        apexGem.position.set(0, apexY + 0.020 * S, 0.008 * S);
        apexGem.scale.set(0.95, 1.30, 0.75);
        animGroup.add(apexGem);
    }

    studGeo.dispose();
    gemGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.orbCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_heresy_gaze_orb', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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