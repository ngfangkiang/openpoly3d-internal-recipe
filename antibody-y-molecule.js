// Asset: antibody_y_molecule | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Stylized IgG Y-shaped antibody with paired heavy/light polypeptide chains, disulfide bridges,
// paratope antigen-binding receptors, optional docked antigen targets, and clinical display plinth.

export const meta = {
    id: 'antibody_y_molecule',
    name: 'Antibody Y Molecule',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'pickup'],
    sceneTags: ['science', 'biology', 'immunology', 'antibody', 'molecule', 'medical', 'lab', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_cyan', options: ['clinical_cyan', 'immuno_violet', 'crimson_alert'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armSpreadDeg: { type: 'number', group: 'proportion', default: 44, min: 30, max: 58, step: 4 },
        hasAntigenTargets: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Cyan IgG', values: { colorway: 'clinical_cyan', accentColor: '', armSpreadDeg: 44, hasAntigenTargets: true, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Receptor Study', values: { colorway: 'immuno_violet', accentColor: '', armSpreadDeg: 34, hasAntigenTargets: false, hasPedestal: true, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crimson Alert Complex', values: { colorway: 'crimson_alert', accentColor: '', armSpreadDeg: 54, hasAntigenTargets: true, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bio-Luminescent Scan', values: { colorway: 'clinical_cyan', accentColor: '#00E5FF', armSpreadDeg: 48, hasAntigenTargets: true, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Floating Game Pickup', values: { colorway: 'immuno_violet', accentColor: '#FF3B6B', armSpreadDeg: 40, hasAntigenTargets: true, hasPedestal: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dna_double_helix_showcase', 'virus_capsid_orb', 'white_blood_cell_drone', 'microscope_lab_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_cyan', 'immuno_violet', 'crimson_alert'], 'clinical_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armSpreadDeg = clamp(options.armSpreadDeg, 30, 58, 44);
    const hasAntigenTargets = options.hasAntigenTargets !== undefined ? Boolean(options.hasAntigenTargets) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armSpreadDeg, hasAntigenTargets, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        clinical_cyan: { heavy: '#2F88D8', light: '#7CD4F8', metal: '#B8C4D0', plinth: '#232A34', antigen: '#FF6B5B', glow: '#00E5FF' },
        immuno_violet: { heavy: '#6B4FD6', light: '#B79AF5', metal: '#C6CED8', plinth: '#262334', antigen: '#FF9E2C', glow: '#D55BFF' },
        crimson_alert: { heavy: '#C93B4B', light: '#F59B8E', metal: '#D4A24C', plinth: '#2A2226', antigen: '#3FB950', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const spreadRad = (armSpreadDeg * Math.PI) / 180;
    const plinthH = 0.16 * S;
    const stemMountH = 0.14 * S;
    const fcLen = 0.44 * S;
    const fabLen = 0.46 * S;
    const baseY = hasPedestal ? (plinthH + stemMountH) : -(fcLen * 0.56);

    const L = strictLayout({
        S,
        spreadRad,
        plinthW: 0.74 * S,
        plinthH,
        plinthD: 0.56 * S,
        stemMountH,
        baseY,
        fcLen,
        fabLen,
        hingeY: baseY + fcLen,
        fcHalfX: 0.068 * S,
        rDomain: 0.072 * S,
        rLightDomain: 0.056 * S,
        rSpine: 0.028 * S,
        rBridge: 0.015 * S,
        rAntigen: 0.088 * S,
        rOrbit: 0.54 * S
    });

    const matHeavy = makeMat('mat_ab_heavy_chain', 'primary_surface', {
        color: pal.heavy, roughness: 0.36, metalness: 0.08, hdrClearcoat: 0.55
    });
    const matLight = makeMat('mat_ab_light_chain', 'organic_skin', {
        color: pal.light, roughness: 0.48, metalness: 0.04, hdrClearcoat: 0.35
    });
    const matMetal = makeMat('mat_ab_disulfide_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_ab_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matAntigen = makeMat('mat_ab_antigen', 'stone_mineral', {
        color: pal.antigen, roughness: 0.58, metalness: 0.10
    });
    const matGlass = makeMat('mat_ab_hinge_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_ab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ab_heavy_chain) matByName.mat_ab_heavy_chain.color.set(p.heavy);
        if (matByName.mat_ab_light_chain) matByName.mat_ab_light_chain.color.set(p.light);
        if (matByName.mat_ab_disulfide_metal) matByName.mat_ab_disulfide_metal.color.set(p.metal);
        if (matByName.mat_ab_plinth) matByName.mat_ab_plinth.color.set(p.plinth);
        if (matByName.mat_ab_antigen) matByName.mat_ab_antigen.color.set(p.antigen);
        if (matByName.mat_ab_glow) {
            matByName.mat_ab_glow.color.set(g);
            setDayEmissive(matByName.mat_ab_glow, g, 0.35);
            setNightEmissive(matByName.mat_ab_glow, g, 1.45);
        }
    });

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('antibody_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`antibody_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.014 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plinthPad = makeMesh('antibody_plinth_top_pad', makeRoundedBox(L.plinthW * 0.76, 0.024 * S, L.plinthD * 0.72, 0.010 * S, 2, roleProfile.smoothness), matMetal);
        plinthPad.position.set(0, L.plinthH + 0.008 * S, 0);
        const padGlowRing = makeMesh('antibody_plinth_glow_ring', new THREE.TorusGeometry(0.15 * S, 0.010 * S, 8, 24), matGlow, false);
        padGlowRing.rotation.x = Math.PI * 0.5;
        padGlowRing.position.set(0, L.plinthH + 0.020 * S, 0);
        animGroup.add(plinthPad, padGlowRing);

        const rearVent = makeMesh('antibody_plinth_rear_vent', makeRecessedPanel(L.plinthW * 0.56, L.plinthH * 0.56, 0.038 * S, 0.024 * S, 0.020 * S, 0.006 * S), matMetal);
        rearVent.rotation.y = Math.PI;
        rearVent.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 + 0.008 * S);
        animGroup.add(rearVent);

        const plaqueHousing = markNamedPart(makeMesh('antibody_plaque_bezel', makeRoundedBox(0.36 * S, 0.098 * S, 0.042 * S, 0.012 * S, 2, roleProfile.smoothness), matMetal));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_ab_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F1520';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('IgG-Y ANTIBODY', w * 0.5, h * 0.38, w - 44);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 28px monospace';
            ctx2d.fillText('150 kDa  |  FAB-FC', w * 0.5, h * 0.72, w - 44);
        }, { width: 512, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true });
        mountSurfaceDecal('antibody_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.074 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        const mountStem = makeMesh('antibody_mount_stem', makeRoundedBox(0.085 * S, L.stemMountH + 0.05 * S, 0.085 * S, 0.022 * S, 2, roleProfile.smoothness), matMetal);
        mountStem.position.set(0, L.plinthH + L.stemMountH * 0.5 + 0.01 * S, 0);
        const mountCradle = makeMesh('antibody_mount_cradle', makeRoundedBox(L.fcHalfX * 2.5, 0.045 * S, 0.11 * S, 0.016 * S, 2, roleProfile.smoothness), matMetal);
        mountCradle.position.set(0, L.baseY + 0.012 * S, 0);
        animGroup.add(mountStem, mountCradle);
    }

    const fcDomainGeo = makeRoundedBox(L.rDomain * 1.72, L.fcLen * 0.44, L.rDomain * 1.62, L.rDomain * 0.62, 3, 2.5);
    const fcBandGeo = makeRoundedBox(L.rDomain * 1.86, 0.024 * S, L.rDomain * 1.74, 0.008 * S, 2, 2.4);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const xCol = sx * L.fcHalfX;
        const fcSpine = makeMesh(`antibody_fc_spine_${tag}`, makeTaperedTube(
            [[xCol, L.baseY, 0], [xCol * 1.04, L.baseY + L.fcLen * 0.5, 0], [xCol * 0.92, L.hingeY, 0]],
            [L.rSpine * 1.1, L.rSpine, L.rSpine * 0.95], 12, 10
        ), matHeavy);
        const ch3 = markNamedPart(makeMesh(`antibody_ch3_domain_${tag}`, fcDomainGeo, matHeavy));
        ch3.position.set(xCol, L.baseY + L.fcLen * 0.23, 0);
        const ch2 = markNamedPart(makeMesh(`antibody_ch2_domain_${tag}`, fcDomainGeo, matHeavy));
        ch2.position.set(xCol * 1.03, L.baseY + L.fcLen * 0.69, 0);
        const fcBand = makeMesh(`antibody_fc_band_${tag}`, fcBandGeo, matMetal);
        fcBand.position.set(xCol * 1.02, L.baseY + L.fcLen * 0.46, 0);
        animGroup.add(fcSpine, ch3, ch2, fcBand);
    }
    fcDomainGeo.dispose();
    fcBandGeo.dispose();

    const fcBridgeLowY = L.baseY + L.fcLen * 0.28;
    const fcBridgeHighY = L.baseY + L.fcLen * 0.86;
    makeStrutBetween('antibody_fc_bridge_low', [-L.fcHalfX, fcBridgeLowY, 0], [L.fcHalfX, fcBridgeLowY, 0], L.rBridge, matMetal, { embed: 0.02 * S, parent: animGroup });
    makeStrutBetween('antibody_fc_bridge_high', [-L.fcHalfX, fcBridgeHighY, 0], [L.fcHalfX, fcBridgeHighY, 0], L.rBridge, matMetal, { embed: 0.02 * S, parent: animGroup });

    const glycoGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
    for (const sz of [-1, 1]) {
        const bead = makeMesh(`antibody_glycan_bead_${sz > 0 ? 'f' : 'b'}`, glycoGeo, matGlow, false);
        bead.position.set(0, L.baseY + L.fcLen * 0.58, sz * 0.032 * S);
        animGroup.add(bead);
    }
    glycoGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.hingeY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.8 }
    }));
    const hingeCore = makeMesh('antibody_hinge_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0))), matGlow, false);
    const hingeShell = makeMesh('antibody_hinge_glass', new THREE.SphereGeometry(0.095 * S, 14, 10), matGlass, false);
    corePivot.add(hingeCore, hingeShell);

    const fabHeavyGeo = makeRoundedBox(L.rDomain * 1.56, L.fabLen * 0.42, L.rDomain * 1.48, L.rDomain * 0.56, 3, 2.5);
    const fabLightGeo = makeRoundedBox(L.rLightDomain * 1.58, L.fabLen * 0.39, L.rLightDomain * 1.50, L.rLightDomain * 0.54, 3, 2.5);
    const receptorRingGeo = new THREE.TorusGeometry(0.088 * S, 0.015 * S, 8, 20);
    const spikeGeo = new THREE.ConeGeometry(0.022 * S, 0.056 * S, 6);

    let maxTopY = L.hingeY + L.fabLen;

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const dirX = sx * Math.sin(L.spreadRad);
        const dirY = Math.cos(L.spreadRad);
        const perpX = sx * Math.cos(L.spreadRad);
        const perpY = -Math.sin(L.spreadRad);
        const armRotZ = -sx * L.spreadRad;

        const armStart = [sx * L.fcHalfX * 0.86, L.hingeY, 0];
        const armMid = [armStart[0] + dirX * L.fabLen * 0.50, armStart[1] + dirY * L.fabLen * 0.50, 0];
        const armTip = [armStart[0] + dirX * L.fabLen, armStart[1] + dirY * L.fabLen, 0];

        const heavySpine = makeMesh(`antibody_fab_heavy_spine_${tag}`, makeTaperedTube(
            [armStart, armMid, armTip], [L.rSpine * 0.98, L.rSpine * 0.92, L.rSpine * 0.82], 12, 10
        ), matHeavy);
        animGroup.add(heavySpine);

        const ch1Pos = [armStart[0] + dirX * L.fabLen * 0.28, armStart[1] + dirY * L.fabLen * 0.28, 0];
        const vhPos = [armStart[0] + dirX * L.fabLen * 0.74, armStart[1] + dirY * L.fabLen * 0.74, 0];
        const ch1 = markNamedPart(makeMesh(`antibody_ch1_domain_${tag}`, fabHeavyGeo, matHeavy));
        ch1.position.set(ch1Pos[0], ch1Pos[1], ch1Pos[2]);
        ch1.rotation.z = armRotZ;
        const vh = markNamedPart(makeMesh(`antibody_vh_domain_${tag}`, fabHeavyGeo, matHeavy));
        vh.position.set(vhPos[0], vhPos[1], vhPos[2]);
        vh.rotation.z = armRotZ;
        animGroup.add(ch1, vh);

        const lightOffset = 0.118 * S;
        const clStart = [armStart[0] + dirX * L.fabLen * 0.14 + perpX * lightOffset, armStart[1] + dirY * L.fabLen * 0.14 + perpY * lightOffset, 0];
        const clMid = [armStart[0] + dirX * L.fabLen * 0.52 + perpX * lightOffset, armStart[1] + dirY * L.fabLen * 0.52 + perpY * lightOffset, 0];
        const vlTip = [armStart[0] + dirX * L.fabLen * 0.96 + perpX * lightOffset, armStart[1] + dirY * L.fabLen * 0.96 + perpY * lightOffset, 0];

        const lightSpine = makeMesh(`antibody_fab_light_spine_${tag}`, makeTaperedTube(
            [clStart, clMid, vlTip], [L.rSpine * 0.82, L.rSpine * 0.78, L.rSpine * 0.72], 10, 8
        ), matLight);
        animGroup.add(lightSpine);

        const clPos = [armStart[0] + dirX * L.fabLen * 0.30 + perpX * lightOffset, armStart[1] + dirY * L.fabLen * 0.30 + perpY * lightOffset, 0];
        const vlPos = [armStart[0] + dirX * L.fabLen * 0.74 + perpX * lightOffset, armStart[1] + dirY * L.fabLen * 0.74 + perpY * lightOffset, 0];
        const cl = markNamedPart(makeMesh(`antibody_cl_domain_${tag}`, fabLightGeo, matLight));
        cl.position.set(clPos[0], clPos[1], clPos[2]);
        cl.rotation.z = armRotZ;
        const vl = markNamedPart(makeMesh(`antibody_vl_domain_${tag}`, fabLightGeo, matLight));
        vl.position.set(vlPos[0], vlPos[1], vlPos[2]);
        vl.rotation.z = armRotZ;
        animGroup.add(cl, vl);

        makeStrutBetween(`antibody_fab_bridge_lo_${tag}`, ch1Pos, clPos, L.rBridge * 0.9, matMetal, { embed: 0.018 * S, parent: animGroup });
        makeStrutBetween(`antibody_fab_bridge_hi_${tag}`, vhPos, vlPos, L.rBridge * 0.9, matMetal, { embed: 0.018 * S, parent: animGroup });

        const cupX = armStart[0] + dirX * (L.fabLen + 0.025 * S) + perpX * (lightOffset * 0.50);
        const cupY = armStart[1] + dirY * (L.fabLen + 0.025 * S) + perpY * (lightOffset * 0.50);
        const receptorRing = makeMesh(`antibody_paratope_ring_${tag}`, receptorRingGeo, matGlow, false);
        receptorRing.position.set(cupX, cupY, 0);
        receptorRing.rotation.set(Math.PI * 0.5, 0, armRotZ);
        const receptorCollar = makeMesh(`antibody_paratope_collar_${tag}`, makeRoundedBox(0.18 * S, 0.036 * S, 0.11 * S, 0.014 * S, 2, 2.4), matMetal);
        receptorCollar.position.set(cupX - dirX * 0.025 * S, cupY - dirY * 0.025 * S, 0);
        receptorCollar.rotation.z = armRotZ;
        animGroup.add(receptorRing, receptorCollar);

        if (cupY + 0.12 * S > maxTopY) maxTopY = cupY + 0.12 * S;

        if (hasAntigenTargets) {
            const agX = cupX + dirX * 0.135 * S;
            const agY = cupY + dirY * 0.135 * S;
            const agCore = markNamedPart(makeMesh(`antibody_antigen_${tag}`, bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rAntigen, 0))), matAntigen));
            agCore.position.set(agX, agY, 0);
            agCore.userData.allowFloat = true;
            animGroup.add(agCore);

            const spikeDirs = [[0, 1, 0], [sx * 0.85, 0.4, 0.35], [-sx * 0.4, 0.35, -0.82]];
            for (const [idx, d] of spikeDirs.entries()) {
                const len = Math.hypot(d[0], d[1], d[2]) || 1;
                const nx = d[0] / len;
                const ny = d[1] / len;
                const nz = d[2] / len;
                const sp = makeMesh(`antibody_antigen_spike_${tag}_${idx}`, spikeGeo, matGlow, false);
                sp.position.set(agX + nx * L.rAntigen * 0.92, agY + ny * L.rAntigen * 0.92, nz * L.rAntigen * 0.92);
                sp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(nx, ny, nz));
                sp.userData.allowFloat = true;
                animGroup.add(sp);
            }
            if (agY + L.rAntigen + 0.06 * S > maxTopY) maxTopY = agY + L.rAntigen + 0.06 * S;
        }
    }
    fabHeavyGeo.dispose();
    fabLightGeo.dispose();
    receptorRingGeo.dispose();
    spikeGeo.dispose();

    if (hasAntigenTargets) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.hingeY + 0.06 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.7 }
        }));
        const orbitGeo = new THREE.TorusGeometry(L.rOrbit, 0.015 * S, 8, 28);
        const orbitMesh = makeMesh('antibody_scan_orbit_ring', orbitGeo, matMetal);
        orbitMesh.rotation.set(0.52, 0, 0.24);
        orbitMesh.userData.allowFloat = true;
        ringPivot.add(orbitMesh);
        orbitGeo.dispose();

        const nodeGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
        for (const sx of [-1, 1]) {
            const node = makeMesh(`antibody_orbit_node_${sx > 0 ? 'l' : 'r'}`, nodeGeo, matGlow, false);
            node.position.set(sx * L.rOrbit * 0.97, sx * L.rOrbit * 0.23, 0);
            node.userData.allowFloat = true;
            ringPivot.add(node);
        }
        nodeGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, maxTopY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('pickup_center', corePivot, [0, 0, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_antibody_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}