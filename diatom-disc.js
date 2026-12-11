// Asset: diatom_disc | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Centric Diatom Frustule (Arachnoidiscus / Coscinodiscus) scientific showcase specimen with dual-valve silica shell, radial costae, chloroplasts, and Vernier orbit ring.

export const meta = {
    id: 'diatom_disc',
    name: 'Centric Diatom Disc Specimen',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'educational_specimen'],
    sceneTags: ['science', 'biology', 'microscopic', 'diatom', 'marine', 'algae', 'specimen', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silica_opal', options: ['silica_opal', 'chlorophyll_jade', 'abyssal_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        discDepth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.30, step: 0.02 },
        spokeCount: { type: 'number', group: 'structure', default: 12, min: 8, max: 16, step: 4 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Opalescent Silica Frustule', values: { colorway: 'silica_opal', accentColor: '', discDepth: 0.22, spokeCount: 12, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Jade Specimen', values: { colorway: 'chlorophyll_jade', accentColor: '', discDepth: 0.16, spokeCount: 8, hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Abyssal Coscinodiscus', values: { colorway: 'abyssal_cobalt', accentColor: '', discDepth: 0.30, spokeCount: 16, hasOrbitRing: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Darkfield', values: { colorway: 'abyssal_cobalt', accentColor: '#00E5FF', discDepth: 0.24, spokeCount: 12, hasOrbitRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amber Sunburst Frustule', values: { colorway: 'chlorophyll_jade', accentColor: '#FF9E2C', discDepth: 0.26, spokeCount: 16, hasOrbitRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['microscope_specimen_slide', 'dna_double_helix', 'radiolarian_sphere', 'chloroplast_cutaway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeOffsetGroup,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silica_opal', 'chlorophyll_jade', 'abyssal_cobalt'], 'silica_opal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const discDepth = clamp(options.discDepth, 0.16, 0.30, 0.22);
    const spokeCount = clampInt(options.spokeCount, 8, 16, 12);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, discDepth, spokeCount, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        silica_opal: { silica: '#E6F0F5', glass: '#9CE3F8', metal: '#C6A462', plinth: '#262C36', plastid: '#4FA862', plate: '#203645', glow: '#00E5FF' },
        chlorophyll_jade: { silica: '#DCEFE3', glass: '#8BE3BE', metal: '#B8C4D0', plinth: '#232E2B', plastid: '#68BA4A', plate: '#1D3B32', glow: '#52F29B' },
        abyssal_cobalt: { silica: '#D4E4F7', glass: '#7BC3F5', metal: '#9EB3CC', plinth: '#1E2432', plastid: '#3D98C9', plate: '#182842', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.silica_opal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rDisc = 0.36 * S;
    const plinthH = 0.15 * S;
    const stemH = 0.19 * S;
    const discY = plinthH + stemH + rDisc + 0.015 * S;
    const L = strictLayout({
        S,
        plinthW: 0.72 * S,
        plinthH,
        plinthD: 0.54 * S,
        stemH,
        rDisc,
        rInner: rDisc * 0.84,
        rHub: rDisc * 0.20,
        rOrbit: rDisc * 1.30,
        discD: discDepth * S,
        discY,
        spokeCount
    });

    const matSilica = makeMat('mat_diatom_silica', 'primary_surface', {
        color: pal.silica, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.16
    });
    const matPlate = makeMat('mat_diatom_plate', 'stone_mineral', {
        color: pal.plate, roughness: 0.62, metalness: 0.06
    });
    const matMetal = makeMat('mat_diatom_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_diatom_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_diatom_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matPlastid = makeMat('mat_diatom_plastid', 'organic_skin', {
        color: pal.plastid, roughness: 0.44, metalness: 0.04
    });
    const matGlow = makeMat('mat_diatom_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silica_opal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_diatom_silica) matByName.mat_diatom_silica.color.set(p.silica);
        if (matByName.mat_diatom_plate) matByName.mat_diatom_plate.color.set(p.plate);
        if (matByName.mat_diatom_metal) matByName.mat_diatom_metal.color.set(p.metal);
        if (matByName.mat_diatom_plinth) matByName.mat_diatom_plinth.color.set(p.plinth);
        if (matByName.mat_diatom_glass) matByName.mat_diatom_glass.color.set(p.glass);
        if (matByName.mat_diatom_plastid) matByName.mat_diatom_plastid.color.set(p.plastid);
        if (matByName.mat_diatom_glow) {
            matByName.mat_diatom_glow.color.set(g);
            setDayEmissive(matByName.mat_diatom_glow, g, 0.35);
            setNightEmissive(matByName.mat_diatom_glow, g, 1.55);
        }
    });

    // ---- 1. Lab Display Plinth, Leveling Feet, Spec Plaque & Rear Calibration Bay ----
    const plinth = markNamedPart(makeMesh(
        'specimen_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.009 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthCollar = makeMesh(
        'plinth_top_collar',
        makeRoundedBox(L.plinthW * 0.62, 0.026 * S, L.plinthD * 0.56, 0.010 * S, 2, roleProfile.smoothness),
        matMetal
    );
    plinthCollar.position.set(0, L.plinthH + 0.008 * S, 0);
    animGroup.add(plinthCollar);

    const plaqueHousing = markNamedPart(makeMesh(
        'specimen_plaque_bezel',
        makeRoundedBox(0.36 * S, 0.096 * S, 0.044 * S, 0.012 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_diatom_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1722';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F0F6FC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('CENTRIC DIATOM', 28, 62, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('SiO2 FRUSTULE · 120 um', 28, 104, w - 56);
        ctx2d.fillStyle = '#8FA3B8';
        ctx2d.fillRect(28, 122, w * 0.62, 10);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 122, w * 0.24, 10);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('specimen_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.072 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearBay = makeMesh(
        'plinth_rear_bay',
        makeRecessedPanel(L.plinthW * 0.50, L.plinthH * 0.64, 0.036 * S, 0.022 * S, 0.020 * S, 0.006 * S),
        matMetal
    );
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 - 0.006 * S);
    animGroup.add(rearBay);

    // ---- 2. Pedestal Stem & Twin Specimen Caliper Cradle Arms ----
    const stemGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.082 * S, 0.03 * S],
        [0.056 * S, L.stemH * 0.45], [0.072 * S, L.stemH * 0.88],
        [0.092 * S, L.stemH], [0, L.stemH]
    ], lodSeg(20, 12));
    const stem = markNamedPart(makeMesh('specimen_stem', stemGeo, matMetal));
    stem.position.set(0, L.plinthH + 0.012 * S, 0);
    animGroup.add(stem);

    const yokeHub = makeMesh(
        'cradle_yoke_hub',
        makeRoundedBox(0.24 * S, 0.052 * S, L.discD * 0.62, 0.014 * S, 2, roleProfile.smoothness),
        matPlinth
    );
    yokeHub.position.set(0, L.plinthH + L.stemH + 0.012 * S, 0);
    animGroup.add(yokeHub);

    const cradleArmGeo = makeRoundedBox(0.042 * S, 0.16 * S, 0.056 * S, 0.012 * S, 2, roleProfile.smoothness);
    const clampPadGeo = makeRoundedBox(0.056 * S, 0.044 * S, L.discD * 0.72, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const arm = makeMesh(`cradle_arm_${tag}`, cradleArmGeo, matMetal);
        arm.position.set(sx * 0.145 * S, L.plinthH + L.stemH + 0.068 * S, 0);
        arm.rotation.z = -sx * 0.46;
        animGroup.add(arm);

        const pad = makeMesh(`cradle_clamp_${tag}`, clampPadGeo, matPlinth);
        pad.position.set(sx * 0.195 * S, L.discY - L.rDisc * 0.83, 0);
        pad.rotation.z = -sx * 0.56;
        animGroup.add(pad);
    }
    cradleArmGeo.dispose();
    clampPadGeo.dispose();

    // ---- 3. Hero Centric Diatom Frustule (Epitheca, Hypotheca & Girdle Band) ----
    const frustuleGroup = markNamedPart(makeMesh(
        'frustule_inner_plate',
        makeLatheProfile([
            [0, -L.discD * 0.24], [L.rInner, -L.discD * 0.24],
            [L.rInner, L.discD * 0.24], [0, L.discD * 0.24]
        ], lodSeg(28, 16)),
        matPlate
    ));
    frustuleGroup.rotation.x = Math.PI * 0.5;
    frustuleGroup.position.set(0, L.discY, 0);
    animGroup.add(frustuleGroup);

    const girdleGeo = makeLatheProfile([
        [0, -L.discD * 0.34], [L.rDisc * 0.96, -L.discD * 0.34],
        [L.rDisc * 0.995, -L.discD * 0.22], [L.rDisc * 0.995, L.discD * 0.22],
        [L.rDisc * 0.96, L.discD * 0.34], [0, L.discD * 0.34]
    ], lodSeg(32, 18));
    const girdleMesh = markNamedPart(makeMesh('frustule_girdle_band', girdleGeo, matMetal));
    girdleMesh.rotation.x = Math.PI * 0.5;
    girdleMesh.position.set(0, L.discY, 0);
    animGroup.add(girdleMesh);

    const buildValveRim = (name, zSign, rOuterScale) => {
        const rOut = L.rDisc * rOuterScale;
        const rLip = L.rInner * 0.98;
        const hHalf = L.discD * 0.5;
        const rimGeo = makeLatheProfile([
            [rLip, 0], [rOut * 0.96, 0], [rOut, hHalf * 0.28],
            [rOut * 0.985, hHalf * 0.78], [rOut * 0.91, hHalf],
            [rLip * 1.01, hHalf * 0.94], [rLip, hHalf * 0.56], [rLip, 0]
        ], lodSeg(32, 18));
        const rim = markNamedPart(makeMesh(name, rimGeo, matSilica));
        rim.rotation.x = zSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        rim.position.set(0, L.discY, zSign * (L.discD * 0.04));
        animGroup.add(rim);
        return rim;
    };
    buildValveRim('frustule_epitheca_rim', 1, 1.02);
    buildValveRim('frustule_hypotheca_rim', -1, 0.98);

    // 512px Circular Areolae Pore-Lattice Decal on Front & Back Valve Plates
    const matAreolae = makeCanvasDecal('mat_diatom_areolae_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.48;
        const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.08, cx, cy, rad);
        grad.addColorStop(0, '#1C3B4F');
        grad.addColorStop(0.55, pal.plate);
        grad.addColorStop(1, '#10202C');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);

        for (let ring = 1; ring <= 6; ring++) {
            const rr = rad * (0.22 + ring * 0.115);
            ctx2d.strokeStyle = 'rgba(210, 240, 255, 0.28)';
            ctx2d.lineWidth = 2.5;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rr, 0, Math.PI * 2);
            ctx2d.stroke();

            const dots = Math.round(L.spokeCount * (ring >= 4 ? 2 : 1));
            for (let j = 0; j < dots; j++) {
                const a = (j / dots) * Math.PI * 2 + (ring % 2 === 0 ? Math.PI / dots : 0);
                const px = cx + Math.cos(a) * rr;
                const py = cy + Math.sin(a) * rr;
                ctx2d.fillStyle = ring <= 2 ? glowHex : 'rgba(224, 246, 255, 0.65)';
                ctx2d.beginPath();
                ctx2d.arc(px, py, 4.5 + ring * 0.6, 0, Math.PI * 2);
                ctx2d.fill();
            }
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.18, 0, Math.PI * 2);
        ctx2d.stroke();
    }, {
        size: 512, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.72, nightUseAccent: true
    });

    const decalDia = L.rInner * 1.78;
    mountSurfaceDecal('frustule_areolae_front', frustuleGroup, matAreolae, [decalDia, decalDia], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('frustule_areolae_back', frustuleGroup, matAreolae, [decalDia, decalDia], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 4. Sculpted Radial Silica Costae (Front + Back), Hyaline Rings & Marginal Fultoportulae ----
    const hubRingGeo = new THREE.TorusGeometry(L.rHub, 0.017 * S, 8, lodSeg(20, 12));
    for (const zSign of [1, -1]) {
        const tag = zSign > 0 ? 'f' : 'b';
        const hubRing = makeMesh(`central_hyaline_ring_${tag}`, hubRingGeo, matSilica);
        hubRing.position.set(0, L.discY, zSign * (L.discD * 0.30));
        animGroup.add(hubRing);
    }
    hubRingGeo.dispose();

    const ribLen = L.rInner - L.rHub + 0.025 * S;
    const ribMidR = L.rHub + ribLen * 0.5 - 0.010 * S;
    const ribGeo = makeRoundedBox(ribLen, 0.018 * S, 0.026 * S, 0.005 * S, 1, roleProfile.smoothness);
    const processGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.016 * S, 0.032 * S],
        [0.024 * S, 0.048 * S], [0.014 * S, 0.062 * S], [0, 0.066 * S]
    ], 8);

    for (let i = 0; i < L.spokeCount; i++) {
        const ang = (i / L.spokeCount) * Math.PI * 2;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);

        for (const zSign of [1, -1]) {
            const tag = zSign > 0 ? 'f' : 'b';
            const rib = makeMesh(`silica_costa_${tag}_${i}`, ribGeo, matSilica);
            rib.position.set(ca * ribMidR, L.discY + sa * ribMidR, zSign * (L.discD * 0.28));
            rib.rotation.z = ang;
            animGroup.add(rib);
        }

        const proc = makeMesh(`fultoportula_${i}`, processGeo, matSilica);
        const rBase = L.rDisc * 0.96;
        proc.position.set(ca * rBase, L.discY + sa * rBase, 0);
        proc.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(proc);
    }
    ribGeo.dispose();
    processGeo.dispose();

    // Translucent Convex Optical Silica Valve Domes (Front + Back)
    const domeGeo = makeLatheProfile([
        [0, 0.045 * S], [L.rInner * 0.36, 0.041 * S],
        [L.rInner * 0.72, 0.026 * S], [L.rInner * 0.98, 0.002 * S],
        [L.rInner * 0.98, -0.006 * S], [0, -0.006 * S]
    ], lodSeg(28, 16));
    for (const zSign of [1, -1]) {
        const tag = zSign > 0 ? 'f' : 'b';
        const dome = markNamedPart(makeMesh(`frustule_silica_dome_${tag}`, domeGeo, matGlass, false));
        dome.rotation.x = zSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        dome.position.set(0, L.discY, zSign * (L.discD * 0.42));
        animGroup.add(dome);
    }
    domeGeo.dispose();

    // ---- 5. Inner Organelle Core (core_pivot: Nucleus + 6 Chloroplast Plastids) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.discY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const nucleusMesh = markNamedPart(makeMesh(
        'diatom_nucleus_core',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.056 * S, 1))),
        matGlow,
        false
    ));
    corePivot.add(nucleusMesh);

    const plastidGeo = makeSmoothBlob(0.042 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.35, scaleY: 0.78, scaleZ: 0.62, seed: 17 });
    const plastidCount = 6;
    const rPlastid = L.rHub * 1.48;
    for (let i = 0; i < plastidCount; i++) {
        const a = (i / plastidCount) * Math.PI * 2;
        const plastid = makeMesh(`chloroplast_${i}`, plastidGeo, matPlastid);
        plastid.position.set(Math.cos(a) * rPlastid, Math.sin(a) * rPlastid, (i % 2 === 0 ? 1 : -1) * (L.discD * 0.14));
        plastid.rotation.z = a + Math.PI * 0.5;
        corePivot.add(plastid);
    }
    plastidGeo.dispose();

    // ---- 6. Optional Scientific Vernier Calibration Orbit Ring (ring_1_pivot) ----
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.discY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringOffset = makeOffsetGroup(ringPivot, 'orbit_ring_offset', { rot: [0.34, 0, 0.22] });

        const orbitGeo = new THREE.TorusGeometry(L.rOrbit, 0.015 * S, 8, lodSeg(32, 20));
        const orbitMesh = markNamedPart(makeMesh('vernier_orbit_ring', orbitGeo, matMetal));
        orbitMesh.userData.allowFloat = true;
        ringOffset.add(orbitMesh);
        orbitGeo.dispose();

        const indexGeo = makeRoundedBox(0.048 * S, 0.028 * S, 0.036 * S, 0.008 * S, 1, roleProfile.smoothness);
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2;
            const node = makeMesh(`vernier_index_${i}`, indexGeo, matSilica);
            node.position.set(Math.cos(a) * L.rOrbit, Math.sin(a) * L.rOrbit, 0);
            node.rotation.z = a;
            node.userData.allowFloat = true;
            ringOffset.add(node);
        }
        indexGeo.dispose();

        const sporeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
        for (let i = 0; i < 2; i++) {
            const a = Math.PI * 0.25 + i * Math.PI;
            const spore = makeMesh(`orbit_spore_${i}`, sporeGeo, matGlow, false);
            spore.position.set(Math.cos(a) * L.rOrbit, Math.sin(a) * L.rOrbit, 0);
            spore.userData.allowFloat = true;
            ringOffset.add(spore);
        }
        sporeGeo.dispose();
    }

    // ---- 7. Sockets, Analytical Colliders & Finalize ----
    addSocket('label_anchor', animGroup, [0, L.discY + L.rDisc + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider([plinth, plaqueHousing, stem], { name: 'col_diatom_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([frustuleGroup, girdleMesh], { name: 'col_diatom_frustule', type: 'sphere', parentNode: animGroup, layer: 'prop' });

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