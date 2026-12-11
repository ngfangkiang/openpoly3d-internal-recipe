// Asset: stinger_barb | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// 4-Stage Chitinous Venom Stinger Barb (Serrated Blade -> Venom Ampoule Collar -> Segmented Shaft -> Helical Wing Fins)

export const meta = {
    id: 'stinger_barb',
    name: 'Stinger Barb',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'stinger', 'barb', 'venom', 'chitin', 'insect', 'organic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hornet_venom', options: ['hornet_venom', 'scorpion_amber', 'void_mantis'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barbLength: { type: 'number', group: 'proportion', default: 0.80, min: 0.64, max: 0.98, step: 0.06 },
        barbPairs: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        finCount: { type: 'number', group: 'structure', default: 3, min: 3, max: 4, step: 1 },
        hasVenomRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Hornet Venom Barb', values: { colorway: 'hornet_venom', accentColor: '', barbLength: 0.80, barbPairs: 3, finCount: 3, hasVenomRing: true, nightMode: false } },
        compact_min: { label: 'Compact Dart', values: { colorway: 'scorpion_amber', accentColor: '', barbLength: 0.64, barbPairs: 2, finCount: 3, hasVenomRing: false, nightMode: false } },
        grand_max: { label: 'Queen Siege Stinger', values: { colorway: 'hornet_venom', accentColor: '', barbLength: 0.98, barbPairs: 4, finCount: 4, hasVenomRing: true, nightMode: false } },
        night_or_state: { label: 'Bioluminescent Toxin', values: { colorway: 'void_mantis', accentColor: '#39FF14', barbLength: 0.86, barbPairs: 3, finCount: 3, hasVenomRing: true, nightMode: true } },
        alt_silhouette: { label: 'Quad-Fin Scorpion Spine', values: { colorway: 'scorpion_amber', accentColor: '#FF9E2C', barbLength: 0.74, barbPairs: 4, finCount: 4, hasVenomRing: false, nightMode: false } }
    },
    relatedAssets: ['venom_vial_flask', 'chitin_recurve_bow', 'wasp_sentinel_drone', 'acid_splash_burst'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeDiamondBlade, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hornet_venom', 'scorpion_amber', 'void_mantis'], 'hornet_venom');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barbLength = clamp(options.barbLength, 0.64, 0.98, 0.80);
    const barbPairs = clampInt(options.barbPairs, 2, 4, 3);
    const finCount = clampInt(options.finCount, 3, 4, 3);
    const hasVenomRing = options.hasVenomRing !== undefined ? Boolean(options.hasVenomRing) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, barbLength, barbPairs, finCount, hasVenomRing, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        hornet_venom: {
            blade: '#2C323B', shell: '#3B3F46', trim: '#E0A628',
            wrap: '#4E3424', vane: '#D9E8C4', glass: '#B8F2C6', glow: '#6BFF2E'
        },
        scorpion_amber: {
            blade: '#3A2C2B', shell: '#5A3628', trim: '#D4A24C',
            wrap: '#3E2720', vane: '#F4DFB6', glass: '#FFD9A0', glow: '#FF9E2C'
        },
        void_mantis: {
            blade: '#262938', shell: '#3A2E52', trim: '#8A63D2',
            wrap: '#2A2236', vane: '#C5F0EC', glass: '#A2F5E8', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hornet_venom;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        len: barbLength,
        halfL: barbLength * 0.5,
        rShaft: 0.017,
        rCollar: 0.036,
        rAmpoule: 0.030,
        headLen: 0.235,
        collarLen: 0.072,
        ampouleLen: 0.095,
        vaneLen: 0.175,
        barbPairs,
        finCount
    });

    const matBlade = makeMat('mat_stinger_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matShell = makeMat('mat_chitin_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.44, metalness: 0.08, microKind: 'scales', aoAxis: 'radial_y'
    });
    const matTrim = makeMat('mat_chitin_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.30, metalness: 0.48, hdrMetalness: 0.82, aoAxis: 'radial_y'
    });
    const matWrap = makeMat('mat_sinew_wrap', 'organic_skin', {
        color: pal.wrap, roughness: 0.82, metalness: 0.02, microKind: 'leather', aoAxis: 'uniform'
    });
    const matVane = makeMat('mat_wing_vane', 'cloth_accent', {
        color: pal.vane, roughness: 0.56, metalness: 0.04, microKind: 'cloth_fold', aoAxis: 'uniform'
    });
    const matGlass = makeMat('mat_ampoule_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide, aoAxis: 'radial_y'
    });
    const matVenom = makeMat('mat_venom_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hornet_venom;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stinger_blade) matByName.mat_stinger_blade.color.set(p.blade);
        if (matByName.mat_chitin_shell) matByName.mat_chitin_shell.color.set(p.shell);
        if (matByName.mat_chitin_trim) matByName.mat_chitin_trim.color.set(p.trim);
        if (matByName.mat_sinew_wrap) matByName.mat_sinew_wrap.color.set(p.wrap);
        if (matByName.mat_wing_vane) matByName.mat_wing_vane.color.set(p.vane);
        if (matByName.mat_ampoule_glass) matByName.mat_ampoule_glass.color.set(p.glass);
        if (matByName.mat_venom_core) {
            matByName.mat_venom_core.color.set(g);
            setDayEmissive(matByName.mat_venom_core, g, 0.42);
            setNightEmissive(matByName.mat_venom_core, g, 1.55);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    const shaftStartZ = -L.halfL + 0.036;
    const shaftEndZ = L.halfL - L.headLen;
    const collarZ = shaftEndZ - L.collarLen * 0.65;
    const ampouleCenterZ = collarZ - L.ampouleLen * 0.52;

    // 1. Segmented Chitin Exoskeleton Shaft (Watertight Lathe, radial_y AO)
    const shaftGeo = makeLatheProfile([
        [0, shaftStartZ],
        [L.rShaft * 0.88, shaftStartZ],
        [L.rShaft * 1.05, shaftStartZ + 0.08],
        [L.rShaft * 0.94, shaftStartZ + 0.16],
        [L.rShaft * 1.12, ampouleCenterZ - L.ampouleLen * 0.55],
        [L.rShaft * 0.72, ampouleCenterZ],
        [L.rShaft * 1.16, shaftEndZ + 0.01],
        [0, shaftEndZ + 0.01]
    ], 14);
    shaftGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('stinger_main_shaft', shaftGeo, matShell)));
    shaftGeo.dispose();

    // 2. Sculpted Chitinous Calyx Collar (Primary-Secondary Bridge)
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaft * 1.25, 0],
        [L.rCollar * 0.92, L.collarLen * 0.25],
        [L.rCollar, L.collarLen * 0.58],
        [L.rCollar * 0.78, L.collarLen],
        [0, L.collarLen]
    ], 14));
    collarGeo.rotateX(Math.PI * 0.5);
    const collar = markNamedPart(makeMesh('stinger_chitin_collar', collarGeo, matTrim));
    collar.position.set(0, 0, collarZ);
    spinPivot.add(collar);
    collarGeo.dispose();

    // 3. Dual-Layer Venom Ampoule Chamber + 4 Chitin Cage Ribs
    const innerVenomGeo = makeLatheProfile([
        [0, -L.ampouleLen * 0.44],
        [L.rAmpoule * 0.52, -L.ampouleLen * 0.38],
        [L.rAmpoule * 0.78, 0],
        [L.rAmpoule * 0.54, L.ampouleLen * 0.38],
        [0, L.ampouleLen * 0.44]
    ], 12);
    innerVenomGeo.rotateX(Math.PI * 0.5);
    const innerVenom = markNamedPart(makeMesh('stinger_venom_reservoir', innerVenomGeo, matVenom, false));
    innerVenom.position.set(0, 0, ampouleCenterZ);
    spinPivot.add(innerVenom);
    innerVenomGeo.dispose();

    const glassAmpouleGeo = makeLatheProfile([
        [0, -L.ampouleLen * 0.48],
        [L.rAmpoule * 0.70, -L.ampouleLen * 0.40],
        [L.rAmpoule, 0],
        [L.rAmpoule * 0.72, L.ampouleLen * 0.40],
        [0, L.ampouleLen * 0.48]
    ], 14);
    glassAmpouleGeo.rotateX(Math.PI * 0.5);
    const glassAmpoule = markNamedPart(makeMesh('stinger_ampoule_glass', glassAmpouleGeo, matGlass, false));
    glassAmpoule.position.set(0, 0, ampouleCenterZ);
    spinPivot.add(glassAmpoule);
    glassAmpouleGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rMid = L.rAmpoule + 0.004;
        const rEnd = L.rShaft * 1.15;
        const cagePts = [
            [Math.cos(a) * rEnd, Math.sin(a) * rEnd, ampouleCenterZ - L.ampouleLen * 0.56],
            [Math.cos(a) * rMid, Math.sin(a) * rMid, ampouleCenterZ - L.ampouleLen * 0.20],
            [Math.cos(a) * (rMid + 0.002), Math.sin(a) * (rMid + 0.002), ampouleCenterZ + L.ampouleLen * 0.20],
            [Math.cos(a) * (L.rCollar * 0.85), Math.sin(a) * (L.rCollar * 0.85), collarZ + 0.015]
        ];
        const cageGeo = makeTaperedTube(cagePts, [0.0045, 0.0055, 0.0055, 0.0045], 12, 6, { profile: 'd_trim' });
        spinPivot.add(makeMesh(`stinger_ampoule_rib_${i + 1}`, cageGeo, matShell));
        cageGeo.dispose();
    }

    // 4. Primary Faceted Stinger Blade + Venom Conduit Ridges
    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.headLen, 0.056, 0.074, 0.026, 0.44), 0.18);
    bladeGeo.rotateX(Math.PI * 0.5);
    const mainBlade = markNamedPart(makeMesh('stinger_warhead_blade', bladeGeo, matBlade));
    mainBlade.position.set(0, 0, shaftEndZ - 0.008);
    spinPivot.add(mainBlade);
    bladeGeo.dispose();

    for (const sgn of [-1, 1]) {
        const canalPts = [
            [0, sgn * 0.012, shaftEndZ + 0.004],
            [0, sgn * 0.014, shaftEndZ + L.headLen * 0.38],
            [0, sgn * 0.007, shaftEndZ + L.headLen * 0.78]
        ];
        const canalGeo = makeTaperedTube(canalPts, [0.005, 0.0045, 0.002], 10, 6, { profile: 'blade_lock' });
        spinPivot.add(makeMesh(`stinger_venom_canal_${sgn > 0 ? 'top' : 'bot'}`, canalGeo, matVenom, false));
        canalGeo.dispose();
    }

    // 5. Stepped Backward-Swept Serrated Barbs (Structure Knob: barbPairs 2..4)
    const barbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.010],
        [0.056, -0.044],
        [0.038, 0.008],
        [0.018, 0.040],
        [0, 0.056]
    ], 0.012, 0.0035, { axis: 'z', cornerRadius: 0.003 }));
    for (let bi = 0; bi < L.barbPairs; bi++) {
        const t = bi / Math.max(1, L.barbPairs - 1);
        const zPos = shaftEndZ + 0.028 + t * (L.headLen * 0.48);
        const barbScale = 1.0 - t * 0.36;
        for (const sgn of [-1, 1]) {
            const barb = makeMesh(`stinger_serrated_barb_${bi + 1}_${sgn > 0 ? 'l' : 'r'}`, barbGeo, matBlade);
            barb.rotation.set(Math.PI * 0.5, 0, sgn > 0 ? 0 : Math.PI);
            barb.scale.set(barbScale, barbScale, barbScale);
            barb.position.set(0, 0, zPos);
            spinPivot.add(barb);
        }
    }
    barbGeo.dispose();

    // 6. Radial Recessed Collar Vents + Bio-Hazard Stripe Decal
    const ventGeo = makeRecessedPanel(0.020, 0.042, 0.014, 0.004, 0.007, 0.002);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5;
        const vent = makeMesh(`stinger_collar_vent_${i + 1}`, ventGeo, matShell);
        vent.position.set(Math.cos(a) * (L.rCollar * 0.88), Math.sin(a) * (L.rCollar * 0.88), collarZ + L.collarLen * 0.48);
        vent.rotation.set(Math.PI * 0.5, 0, a - Math.PI * 0.5);
        spinPivot.add(vent);
    }
    ventGeo.dispose();

    const matStripeDecal = makeCanvasDecal('mat_stinger_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2228';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6B84C';
        for (let sx = -h; sx < w + h; sx += 36) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h);
            ctx2d.lineTo(sx + 18, h);
            ctx2d.lineTo(sx + 18 + h * 0.55, 0);
            ctx2d.lineTo(sx + h * 0.55, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('stinger_hazard_decal', collar, matStripeDecal, [0.028, 0.024], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: spinPivot
    });

    // 7. Spiral Sinew Tendon Wrap, Armored Exoskeleton Ring Bands & Longitudinal Carapace Ribs
    const wrapStartZ = shaftStartZ + L.vaneLen + 0.015;
    const wrapEndZ = ampouleCenterZ - L.ampouleLen * 0.62;
    const wrapSpan = Math.max(0.08, wrapEndZ - wrapStartZ);
    const wrapPts = [];
    for (let k = 0; k <= 26; k++) {
        const t = k / 26;
        const ang = t * Math.PI * 6;
        const r = L.rShaft + 0.0032;
        wrapPts.push([Math.cos(ang) * r, Math.sin(ang) * r, wrapStartZ + t * wrapSpan]);
    }
    const wrapGeo = makeTaperedTube(wrapPts, 0.0058, 26, 6, { profile: 'strap' });
    spinPivot.add(markNamedPart(makeMesh('stinger_sinew_wrap', wrapGeo, matWrap)));
    wrapGeo.dispose();

    const bandGeo = makeLatheProfile([
        [L.rShaft * 0.96, 0],
        [L.rShaft * 1.38, 0.004],
        [L.rShaft * 1.38, 0.020],
        [L.rShaft * 0.96, 0.024]
    ], 12);
    bandGeo.rotateX(Math.PI * 0.5);
    const bandZs = [
        shaftStartZ + L.vaneLen + 0.004,
        wrapStartZ + wrapSpan * 0.50,
        ampouleCenterZ - L.ampouleLen * 0.54
    ];
    for (const [bi, bz] of bandZs.entries()) {
        const band = makeMesh(`stinger_exoskeleton_band_${bi + 1}`, bandGeo, matTrim);
        band.position.set(0, 0, bz);
        spinPivot.add(band);
    }
    bandGeo.dispose();

    const ribGeo = makeRoundedBox(0.0055, 0.0055, wrapSpan + 0.03, 0.002, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5;
        const rib = makeMesh(`stinger_carapace_rib_${i + 1}`, ribGeo, matTrim);
        rib.position.set(Math.cos(a) * (L.rShaft + 0.0012), Math.sin(a) * (L.rShaft + 0.0012), wrapStartZ + wrapSpan * 0.5);
        spinPivot.add(rib);
    }
    ribGeo.dispose();

    // 8. Helical Canted Insect-Wing Stabilizer Fins + Chitin Leading-Edge Spars
    const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0],
        [L.vaneLen * 0.88, 0],
        [L.vaneLen, 0.048],
        [L.vaneLen * 0.62, 0.062],
        [L.vaneLen * 0.44, 0.042],
        [L.vaneLen * 0.24, 0.052],
        [0.016, 0.018]
    ], 0.0055, 0.002, { axis: 'x', cornerRadius: 0.004 }));
    const sparGeo = makeRoundedBox(0.007, 0.008, L.vaneLen * 0.92, 0.0025, 1, 2.4);
    for (let i = 0; i < L.finCount; i++) {
        const ang = (i / L.finCount) * Math.PI * 2;
        const vane = markNamedPart(makeMesh(`stinger_wing_fin_${i + 1}`, vaneGeo, matVane));
        vane.rotation.order = 'ZYX';
        vane.rotation.set(0.08, 0, ang);
        vane.position.set(Math.cos(ang) * (L.rShaft * 0.86), Math.sin(ang) * (L.rShaft * 0.86), shaftStartZ + 0.016);
        spinPivot.add(vane);

        const spar = makeMesh(`stinger_wing_spar_${i + 1}`, sparGeo, matShell);
        spar.rotation.order = 'ZYX';
        spar.rotation.set(0.08, 0, ang);
        spar.position.set(
            Math.cos(ang) * (L.rShaft * 1.15),
            Math.sin(ang) * (L.rShaft * 1.15),
            shaftStartZ + 0.016 + L.vaneLen * 0.46
        );
        spinPivot.add(spar);
    }
    vaneGeo.dispose();
    sparGeo.dispose();

    // 9. Recessed Rear Propulsion Nock + Inner Venom Gland Core
    const nockGeo = makeRecessedPanel(L.rShaft * 2.25, L.rShaft * 2.25, 0.040, 0.0055, 0.022, 0.003);
    const nock = markNamedPart(makeMesh('stinger_rear_nock', nockGeo, matTrim));
    nock.rotation.y = Math.PI;
    nock.position.set(0, 0, shaftStartZ - 0.014);
    spinPivot.add(nock);
    nockGeo.dispose();

    const glandGeo = makeFaceted(new THREE.OctahedronGeometry(0.0095, 0));
    const rearGland = makeMesh('stinger_rear_venom_core', glandGeo, matVenom, false);
    rearGland.position.set(0, 0, shaftStartZ - 0.016);
    spinPivot.add(rearGland);
    glandGeo.dispose();

    // 10. Optional Counter-Rotating Venom Aura Ring & Orbiting Droplets (core_pivot)
    if (hasVenomRing) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, ampouleCenterZ], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(0.052, 0.006, 8, 18);
        const auraRing = makeMesh('stinger_venom_aura_ring', ringGeo, matVenom, false);
        auraRing.userData.allowFloat = true;
        corePivot.add(auraRing);
        ringGeo.dispose();

        const dropGeo = makeFaceted(new THREE.OctahedronGeometry(0.011, 0));
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2;
            const drop = makeMesh(`stinger_venom_droplet_${i + 1}`, dropGeo, matVenom, false);
            drop.position.set(Math.cos(a) * 0.060, Math.sin(a) * 0.060, 0);
            drop.userData.allowFloat = true;
            corePivot.add(drop);
        }
        dropGeo.dispose();
    }

    addSocket('nose_hit', animGroup, [0, 0, shaftEndZ - 0.008 + L.headLen], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, shaftStartZ - 0.034], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_stinger_barb', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}