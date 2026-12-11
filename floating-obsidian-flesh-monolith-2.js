// Asset: floating_obsidian_flesh_monolith | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Monumental levitating volcanic-glass obelisk split open to reveal a pulsing organic flesh core,
// sinuous grasping tendrils, orbiting obsidian shards, and a grounded basalt crater plinth.

export const meta = {
    id: 'floating_obsidian_flesh_monolith',
    name: 'Floating Obsidian Flesh Monolith',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['monolith', 'obsidian', 'flesh', 'volcanic', 'eldritch', 'floating', 'shrine', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_crimson', options: ['obsidian_crimson', 'basalt_violet', 'abyssal_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        monolithHeight: { type: 'number', group: 'proportion', default: 4.2, min: 3.4, max: 5.2, step: 0.3 },
        hasOrbitingShards: { type: 'boolean', group: 'structure', default: true },
        hasTetherPylons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Crimson Monolith',
            values: { colorway: 'obsidian_crimson', accentColor: '', monolithHeight: 4.2, hasOrbitingShards: true, hasTetherPylons: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Dormant Obelisk Shrine',
            values: { colorway: 'basalt_violet', accentColor: '', monolithHeight: 3.4, hasOrbitingShards: false, hasTetherPylons: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Colossal Blood Spire',
            values: { colorway: 'obsidian_crimson', accentColor: '', monolithHeight: 5.2, hasOrbitingShards: true, hasTetherPylons: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Awakened Night Monolith',
            values: { colorway: 'basalt_violet', accentColor: '#FF3B6B', monolithHeight: 4.5, hasOrbitingShards: true, hasTetherPylons: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unbound Amber Relic',
            values: { colorway: 'abyssal_amber', accentColor: '#FF9E2C', monolithHeight: 4.8, hasOrbitingShards: true, hasTetherPylons: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['volcanic_magma_altar', 'obsidian_rune_pylon', 'basalt_lava_archway', 'eldritch_crystal_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeFaceted,
        makeImplicitBlob, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_crimson', 'basalt_violet', 'abyssal_amber'], 'obsidian_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const monolithHeight = clamp(options.monolithHeight, 3.4, 5.2, 4.2);
    const hasOrbitingShards = options.hasOrbitingShards !== undefined ? Boolean(options.hasOrbitingShards) : true;
    const hasTetherPylons = options.hasTetherPylons !== undefined ? Boolean(options.hasTetherPylons) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, monolithHeight, hasOrbitingShards, hasTetherPylons, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_crimson: {
            obsidian: '#1B1E28',
            basalt: '#3A3E4A',
            flesh: '#8C2338',
            fleshDeep: '#5B1424',
            bone: '#D8C8B2',
            iron: '#363C46',
            glow: '#FF3B6B'
        },
        basalt_violet: {
            obsidian: '#1F1B2E',
            basalt: '#3D3A4F',
            flesh: '#6E2468',
            fleshDeep: '#441442',
            bone: '#CFC4D8',
            iron: '#333648',
            glow: '#C44BFF'
        },
        abyssal_amber: {
            obsidian: '#1D1A1C',
            basalt: '#463C38',
            flesh: '#9E3224',
            fleshDeep: '#621B14',
            bone: '#DEC7A4',
            iron: '#3E3632',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 2.05 * S,
        plinthH: 0.44 * S,
        rBasin: 1.24 * S,
        hoverGap: 0.68 * S,
        monoW: 1.56 * S,
        monoD: 1.38 * S,
        monoH: monolithHeight * S,
        rCore: 0.56 * S,
        rOrbit: 1.62 * S,
        hasOrbitingShards: hasOrbitingShards ? 1 : 0,
        hasTetherPylons: hasTetherPylons ? 1 : 0
    });

    const hoverCenterY = L.plinthH + L.hoverGap + L.monoH * 0.50;

    const matObsidian = makeMat('mat_mono_obsidian', 'primary_surface', {
        color: pal.obsidian,
        roughness: 0.14,
        metalness: 0.28,
        hdrMetalness: 0.48,
        clearcoat: 0.65,
        clearcoatRoughness: 0.12,
        aoMode: 'cool',
        weathering: roleProfile.weatheringPreset
    });
    const matBasalt = makeMat('mat_mono_basalt', 'stone_mineral', {
        color: pal.basalt,
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'stone',
        aoBottom: 0.52,
        weathering: 'subtle'
    });
    const matFlesh = makeMat('mat_mono_flesh', 'organic_skin', {
        color: pal.flesh,
        roughness: 0.36,
        metalness: 0.06,
        microKind: 'hide_wrinkle',
        aoMode: 'warm',
        aoBottom: 0.58
    });
    const matFleshDeep = makeMat('mat_mono_flesh_deep', 'organic_skin', {
        color: pal.fleshDeep,
        roughness: 0.44,
        metalness: 0.04,
        microKind: 'hide_wrinkle',
        aoMode: 'warm'
    });
    const matBone = makeMat('mat_mono_bone', 'secondary_trim', {
        color: pal.bone,
        roughness: 0.72,
        metalness: 0.04,
        microKind: 'horn_bone'
    });
    const matIron = makeMat('mat_mono_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_mono_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mono_obsidian) matByName.mat_mono_obsidian.color.set(p.obsidian);
        if (matByName.mat_mono_basalt) matByName.mat_mono_basalt.color.set(p.basalt);
        if (matByName.mat_mono_flesh) matByName.mat_mono_flesh.color.set(p.flesh);
        if (matByName.mat_mono_flesh_deep) matByName.mat_mono_flesh_deep.color.set(p.fleshDeep);
        if (matByName.mat_mono_bone) matByName.mat_mono_bone.color.set(p.bone);
        if (matByName.mat_mono_iron) matByName.mat_mono_iron.color.set(p.iron);
        if (matByName.mat_mono_glow) {
            matByName.mat_mono_glow.color.set(g);
            setDayEmissive(matByName.mat_mono_glow, g, 0.38);
            setNightEmissive(matByName.mat_mono_glow, g, 1.65);
        }
    });

    const markFloat = (mesh) => {
        mesh.userData.allowFloat = true;
        return mesh;
    };

    // ---- 1. Grounded Volcanic Crater Plinth (y = 0) ----
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinth * 1.06, 0],
        [L.rPlinth * 1.02, L.plinthH * 0.42],
        [L.rPlinth * 0.94, L.plinthH],
        [0, L.plinthH]
    ], 8)));
    const plinthBase = markNamedPart(makeMesh('crater_plinth_base', plinthGeo, matBasalt));
    animGroup.add(plinthBase);
    plinthGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.84, 0],
        [L.rPlinth * 0.80, 0.16 * S],
        [L.rBasin * 1.06, 0.20 * S],
        [L.rBasin * 0.94, 0.08 * S],
        [0, 0.08 * S]
    ], 8)));
    const craterCollar = markNamedPart(makeMesh('crater_rim_collar', collarGeo, matObsidian));
    craterCollar.position.set(0, L.plinthH - 0.02 * S, 0);
    animGroup.add(craterCollar);
    collarGeo.dispose();

    const poolGeo = makeLatheProfile([
        [0, 0],
        [L.rBasin * 0.90, 0],
        [L.rBasin * 0.86, 0.06 * S],
        [0, 0.06 * S]
    ], 12);
    const magmaPool = markNamedPart(makeMesh('crater_ichor_pool', poolGeo, matGlow, false));
    magmaPool.position.set(0, L.plinthH + 0.06 * S, 0);
    animGroup.add(magmaPool);
    poolGeo.dispose();

    const rimRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.46 * S, 0.24 * S, 0.36 * S, 0.05 * S, 1, 2.3, 0.78)));
    for (let ri = 0; ri < 6; ri++) {
        const ang = (ri / 6) * Math.PI * 2 + 0.28;
        const rDist = L.rPlinth * 0.76;
        const rock = makeMesh(`crater_rim_boulder_${ri + 1}`, rimRockGeo, matBasalt);
        rock.position.set(Math.cos(ang) * rDist, L.plinthH + 0.08 * S, Math.sin(ang) * rDist);
        rock.rotation.set((rand() - 0.5) * 0.14, ang + 0.4, (rand() - 0.5) * 0.14);
        animGroup.add(rock);
    }
    rimRockGeo.dispose();

    // Hero Asymmetric Accent 1: Tilted Obsidian Ritual Stele + Crystal Cluster on Left-Rear (+X, -Z)
    const steleGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.38 * S, 1.18 * S, 0.24 * S, 0.04 * S, 1, 2.4, 0.62)));
    const ritualStele = markNamedPart(makeMesh('plinth_asymmetric_stele', steleGeo, matObsidian));
    ritualStele.position.set(L.rPlinth * 0.56, L.plinthH + 0.52 * S, -L.rPlinth * 0.44);
    ritualStele.rotation.set(-0.12, -0.55, -0.16);
    animGroup.add(ritualStele);
    steleGeo.dispose();

    const crysGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.13 * S, 0.14 * S], [0.07 * S, 0.44 * S], [0, 0.58 * S]
    ], 5)));
    for (const [ci, dx, dz, rx, rz, sc] of [
        [1, 0.22 * S, 0.14 * S, 0.16, -0.22, 1.0],
        [2, -0.18 * S, 0.18 * S, 0.24, 0.18, 0.78],
        [3, 0.06 * S, -0.20 * S, -0.18, -0.12, 0.86]
    ]) {
        const crys = makeMesh(`plinth_ember_crystal_${ci}`, crysGeo, matGlow, false);
        crys.position.set(L.rPlinth * 0.56 + dx, L.plinthH - 0.02 * S, -L.rPlinth * 0.44 + dz);
        crys.rotation.set(rx, ci * 1.1, rz);
        crys.scale.setScalar(sc);
        animGroup.add(crys);
    }
    crysGeo.dispose();

    // Hero Asymmetric Accent 2: Forged Iron Ritual Anchor Bracket on Right-Front (-X, +Z)
    const anchorBase = makeMesh('plinth_iron_anchor_block', makeRoundedBox(0.42 * S, 0.34 * S, 0.42 * S, 0.04 * S, 1, 2.5, 0.84), matIron);
    anchorBase.position.set(-L.rPlinth * 0.52, L.plinthH + 0.14 * S, L.rPlinth * 0.48);
    anchorBase.rotation.y = 0.42;
    animGroup.add(anchorBase);

    const shackleRing = makeMesh('plinth_iron_shackle_ring', new THREE.TorusGeometry(0.14 * S, 0.036 * S, 6, 12), matIron);
    shackleRing.position.set(-L.rPlinth * 0.52, L.plinthH + 0.36 * S, L.rPlinth * 0.48);
    shackleRing.rotation.set(0.35, 0.42, 0.22);
    animGroup.add(shackleRing);

    // Optional Structure Knob: 4 Grounded Volcanic Tether Pylons
    if (hasTetherPylons) {
        const pyBaseGeo = makeRoundedBox(0.42 * S, 0.26 * S, 0.42 * S, 0.04 * S, 1, 2.5, 0.86);
        const pyShaftGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.28 * S, 1.16 * S, 0.28 * S, 0.03 * S, 1, 2.4, 0.56)));
        const pyCapGeo = new THREE.OctahedronGeometry(0.11 * S, 0);
        const pylonAngles = [0.68, 2.46, 3.82, 5.60];
        for (let pi = 0; pi < pylonAngles.length; pi++) {
            const ang = pylonAngles[pi];
            const px = Math.cos(ang) * L.rPlinth * 0.74;
            const pz = Math.sin(ang) * L.rPlinth * 0.74;
            const pb = makeMesh(`tether_pylon_pedestal_${pi + 1}`, pyBaseGeo, matBasalt);
            pb.position.set(px, L.plinthH + 0.10 * S, pz);
            pb.rotation.y = -ang;
            animGroup.add(pb);

            const ps = makeMesh(`tether_pylon_spire_${pi + 1}`, pyShaftGeo, matObsidian);
            ps.position.set(px, L.plinthH + 0.72 * S, pz);
            ps.rotation.set(Math.sin(ang) * 0.14, -ang, -Math.cos(ang) * 0.14);
            animGroup.add(ps);

            const pc = makeMesh(`tether_pylon_gem_${pi + 1}`, pyCapGeo, matGlow, false);
            pc.position.set(px * 0.92, L.plinthH + 1.32 * S, pz * 0.92);
            animGroup.add(pc);

            makeStrutBetween(`tether_pylon_brace_${pi + 1}`, [px, L.plinthH + 0.24 * S, pz], [px * 0.74, L.plinthH + 0.10 * S, pz * 0.74], 0.038 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        }
        pyBaseGeo.dispose(); pyShaftGeo.dispose(); pyCapGeo.dispose();
    }

    // ---- 2. Levitating Monolith Rig (`float_pivot`, prismatic Y-bobbing) ----
    const floatPivot = mountPivotAtLocal('float_pivot', animGroup, [0, hoverCenterY, 0], {
        role: 'levitation_float',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.14 * S, 0.14 * S] },
        idleMotion: { bobAmpMeters: 0.11 * S, bobHz: 0.45 }
    });

    // Lower Obsidian Keel Spike (tapering down toward crater basin)
    const keelH = L.monoH * 0.30;
    const keelGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -keelH],
        [L.monoW * 0.18, -keelH * 0.52],
        [L.monoW * 0.46, 0],
        [0, 0]
    ], 6, [1.0, 1.0, 0.88])));
    const lowerKeel = markFloat(markNamedPart(makeMesh('monolith_obsidian_keel', keelGeo, matObsidian)));
    lowerKeel.position.set(0, -L.monoH * 0.20, 0);
    floatPivot.add(lowerKeel);
    keelGeo.dispose();

    // Upper Obsidian Crown Spire (asymmetric split peak)
    const crownH = L.monoH * 0.32;
    const crownGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.monoW * 0.46, 0],
        [L.monoW * 0.34, crownH * 0.55],
        [L.monoW * 0.12, crownH * 0.90],
        [0, crownH]
    ], 6, [1.0, 1.0, 0.86])));
    const upperCrown = markFloat(markNamedPart(makeMesh('monolith_obsidian_crown', crownGeo, matObsidian)));
    upperCrown.position.set(0.04 * S, L.monoH * 0.22, 0);
    upperCrown.rotation.z = -0.04;
    floatPivot.add(upperCrown);
    crownGeo.dispose();

    // Split Left & Right Obsidian Carapace Slabs (framing the central flesh fissure)
    const slabH = L.monoH * 0.56;
    const slabGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.monoW * 0.42, slabH, L.monoD * 0.86, 0.08 * S, 1, 2.45, 0.78)));
    for (const sgn of [-1, 1]) {
        const slab = markFloat(markNamedPart(makeMesh(`monolith_obsidian_slab_${sgn > 0 ? 'l' : 'r'}`, slabGeo, matObsidian)));
        slab.position.set(sgn * (L.monoW * 0.30), 0.02 * S, 0);
        slab.rotation.set(0, sgn * 0.08, sgn * -0.05);
        floatPivot.add(slab);
    }
    slabGeo.dispose();

    // Upper Front & Back Obsidian Brow Plates (create dramatic front/back framing for decals & fissures)
    const browGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.monoW * 0.72, L.monoH * 0.18, L.monoD * 0.36, 0.06 * S, 1, 2.4, 0.82)));
    const frontBrow = markFloat(markNamedPart(makeMesh('monolith_obsidian_brow_front', browGeo, matObsidian)));
    frontBrow.position.set(0, L.monoH * 0.19, L.monoD * 0.28);
    const backBrow = markFloat(makeMesh('monolith_obsidian_brow_back', browGeo, matObsidian));
    backBrow.position.set(0, L.monoH * 0.16, -L.monoD * 0.28);
    floatPivot.add(frontBrow, backBrow);
    browGeo.dispose();

    // 512px Procedural Eldritch Glyph Decal on Front Obsidian Brow
    const matRuneDecal = makeCanvasDecal('mat_mono_rune_sigil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.10);
        ctx2d.lineTo(w * 0.80, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.90);
        ctx2d.lineTo(w * 0.20, h * 0.50);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.18, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.04, h * 0.14, 0, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512,
        height: 512,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const browRune = mountSurfaceDecal('monolith_brow_sigil', frontBrow, matRuneDecal, [L.monoW * 0.44, L.monoH * 0.13], {
        face: '+z',
        surfaceOffset: 0.012 * S,
        parent: floatPivot
    });
    if (browRune) markFloat(browRune);

    // 4 Beveled Obsidian Flank Fin Buttresses + Asymmetric Crown Horn
    const finGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.24 * S, L.monoH * 0.36, 0.34 * S, 0.04 * S, 1, 2.35, 0.52)));
    for (const [fi, fx, fy, fz, rz] of [
        [1, L.monoW * 0.52, -0.18 * S, 0.18 * S, -0.18],
        [2, -L.monoW * 0.52, 0.10 * S, -0.16 * S, 0.16],
        [3, L.monoW * 0.46, 0.42 * S, -0.24 * S, -0.12],
        [4, -L.monoW * 0.46, -0.36 * S, 0.22 * S, 0.20]
    ]) {
        const fin = markFloat(makeMesh(`monolith_flank_fin_${fi}`, finGeo, matObsidian));
        fin.position.set(fx, fy, fz);
        fin.rotation.z = rz;
        floatPivot.add(fin);
    }
    finGeo.dispose();

    const hornGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.14 * S, 0.55 * S], [0, 0.96 * S]
    ], 5)));
    const crownHorn = markFloat(makeMesh('monolith_asymmetric_crown_horn', hornGeo, matObsidian));
    crownHorn.position.set(-0.26 * S, L.monoH * 0.32, -0.12 * S);
    crownHorn.rotation.set(-0.14, 0.25, 0.26);
    floatPivot.add(crownHorn);
    hornGeo.dispose();

    // ---- 3. Organic Flesh Core, Bulging Lobes, Sinuous Tendrils & Bone Clasps ----
    const fleshCoreGeo = makeImplicitBlob([
        { op: 'add', a: [0, -L.monoH * 0.22, 0], b: [0, L.monoH * 0.18, 0], r: [L.rCore * 0.72, L.rCore * 0.88] },
        { op: 'add', pos: [0, 0.04 * S, L.monoD * 0.18], r: L.rCore * 0.78 },
        { op: 'add', pos: [0.16 * S, -0.26 * S, -L.monoD * 0.18], r: L.rCore * 0.72 },
        { op: 'add', pos: [-0.20 * S, 0.22 * S, -L.monoD * 0.14], r: L.rCore * 0.64 },
        { op: 'add', pos: [0.24 * S, 0.12 * S, 0.08 * S], r: L.rCore * 0.54 },
        { op: 'add', pos: [-0.24 * S, -0.16 * S, 0.10 * S], r: L.rCore * 0.56 }
    ], { resolution: 22, blend: 0.22 * S, noiseAmp: 0.028, noiseFreq: 4.5, creaseAO: 0.38 });
    const fleshCore = markFloat(markNamedPart(makeMesh('monolith_flesh_column', fleshCoreGeo, matFlesh)));
    floatPivot.add(fleshCore);
    fleshCoreGeo.dispose();

    // Bulging Dorsal & Lateral Flesh Sacs (rich back-3/4 silhouette)
    const sacGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0, 0], r: 0.26 * S },
        { op: 'add', pos: [0.10 * S, -0.16 * S, 0.04 * S], r: 0.18 * S }
    ], { resolution: 14, blend: 0.12 * S, noiseAmp: 0.02, noiseFreq: 5.0 });
    for (const [si, sx, sy, sz] of [
        [1, 0.08 * S, -0.10 * S, -L.monoD * 0.36],
        [2, -0.14 * S, 0.28 * S, -L.monoD * 0.32],
        [3, 0.0, -0.52 * S, L.monoD * 0.26]
    ]) {
        const sac = markFloat(makeMesh(`monolith_flesh_lobe_${si}`, sacGeo, matFleshDeep));
        sac.position.set(sx, sy, sz);
        floatPivot.add(sac);
    }
    sacGeo.dispose();

    // 6 Sinuous Flesh Tendrils wrapping out from the core over the obsidian slabs (front & back)
    const tendrilSpecs = [
        { name: 'flesh_tendril_front_l', pts: [[0.14 * S, 0.24 * S, 0.28 * S], [0.56 * S, 0.38 * S, 0.44 * S], [0.74 * S, 0.06 * S, 0.18 * S], [0.52 * S, -0.34 * S, -0.14 * S]], rads: [0.095 * S, 0.075 * S, 0.055 * S, 0.028 * S] },
        { name: 'flesh_tendril_front_r', pts: [[-0.14 * S, -0.12 * S, 0.32 * S], [-0.58 * S, -0.26 * S, 0.42 * S], [-0.72 * S, 0.14 * S, 0.12 * S], [-0.46 * S, 0.48 * S, -0.18 * S]], rads: [0.095 * S, 0.072 * S, 0.052 * S, 0.026 * S] },
        { name: 'flesh_tendril_back_l', pts: [[0.12 * S, -0.06 * S, -0.30 * S], [0.52 * S, -0.24 * S, -0.46 * S], [0.68 * S, 0.22 * S, -0.28 * S], [0.34 * S, 0.56 * S, -0.08 * S]], rads: [0.090 * S, 0.068 * S, 0.048 * S, 0.024 * S] },
        { name: 'flesh_tendril_back_r', pts: [[-0.16 * S, 0.28 * S, -0.28 * S], [-0.54 * S, 0.44 * S, -0.44 * S], [-0.66 * S, -0.04 * S, -0.32 * S], [-0.36 * S, -0.48 * S, -0.10 * S]], rads: [0.088 * S, 0.066 * S, 0.046 * S, 0.024 * S] },
        { name: 'flesh_tendril_keel_1', pts: [[0.18 * S, -0.52 * S, 0.16 * S], [0.36 * S, -0.82 * S, 0.24 * S], [0.16 * S, -1.16 * S, 0.08 * S]], rads: [0.075 * S, 0.052 * S, 0.022 * S] },
        { name: 'flesh_tendril_keel_2', pts: [[-0.18 * S, -0.48 * S, -0.18 * S], [-0.38 * S, -0.78 * S, -0.22 * S], [-0.14 * S, -1.12 * S, -0.06 * S]], rads: [0.072 * S, 0.048 * S, 0.020 * S] }
    ];
    for (const ts of tendrilSpecs) {
        const tGeo = makeTaperedTube(ts.pts, ts.rads, 14, 7, { capEnds: true });
        const tMesh = markFloat(makeMesh(ts.name, tGeo, matFleshDeep));
        floatPivot.add(tMesh);
        tGeo.dispose();
    }

    // 4 Curved Bone/Chitin Rib Clasps biting across the central fissure
    for (const [bi, side, yOff, zSign] of [
        [1, 1, 0.16 * S, 1],
        [2, -1, -0.24 * S, 1],
        [3, 1, -0.16 * S, -1],
        [4, -1, 0.22 * S, -1]
    ]) {
        const ribGeo = makeTaperedTube([
            [side * 0.56 * S, yOff, zSign * 0.12 * S],
            [side * 0.44 * S, yOff + 0.05 * S, zSign * 0.46 * S],
            [side * 0.18 * S, yOff - 0.02 * S, zSign * 0.52 * S]
        ], [0.062 * S, 0.048 * S, 0.018 * S], 10, 6, { capEnds: true });
        const ribMesh = markFloat(makeMesh(`monolith_bone_clasp_${bi}`, ribGeo, matBone));
        floatPivot.add(ribMesh);
        ribGeo.dispose();
    }

    // ---- 4. Pulsing Core Eye / Energy Heart (`core_pivot`, standard energy core contract) ----
    const corePivot = mountPivotAtLocal('core_pivot', floatPivot, [0, -0.04 * S, L.monoD * 0.34], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.9 }
    });

    const eyeOrb = markFloat(markNamedPart(makeMesh('monolith_core_eye_orb', new THREE.SphereGeometry(0.24 * S, 14, 12), matGlow, false)));
    corePivot.add(eyeOrb);

    const pupilGeo = makeRoundedBox(0.065 * S, 0.28 * S, 0.08 * S, 0.02 * S, 1, 2.5);
    const eyePupil = markFloat(makeMesh('monolith_core_eye_slit', pupilGeo, matObsidian));
    eyePupil.position.set(0, 0, 0.21 * S);
    corePivot.add(eyePupil);
    pupilGeo.dispose();

    const lidGeo = makeTaperedTube([
        [-0.30 * S, 0, 0.02 * S],
        [0, 0.26 * S, 0.18 * S],
        [0.30 * S, 0, 0.02 * S]
    ], [0.034 * S, 0.052 * S, 0.034 * S], 10, 6, { capEnds: true });
    const lidTop = markFloat(makeMesh('monolith_eye_arch_top', lidGeo, matBone));
    const lidBot = markFloat(makeMesh('monolith_eye_arch_bot', lidGeo, matBone));
    lidBot.rotation.z = Math.PI;
    corePivot.add(lidTop, lidBot);
    lidGeo.dispose();

    // ---- 5. Orbiting Obsidian Shards (`ring_outer_pivot`, structure knob) ----
    const ringOuterPivot = mountPivotAtLocal('ring_outer_pivot', floatPivot, [0, 0.05 * S, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y' }
    });

    if (hasOrbitingShards) {
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.42 * S],
            [0.14 * S, -0.10 * S],
            [0.18 * S, 0.14 * S],
            [0, 0.48 * S]
        ], 5)));
        const noduleGeo = new THREE.OctahedronGeometry(0.11 * S, 0);
        for (let oi = 0; oi < 6; oi++) {
            const ang = (oi / 6) * Math.PI * 2 + 0.18;
            const rRad = L.rOrbit * (oi % 2 === 0 ? 1.0 : 0.86);
            const yPos = ((oi % 3) - 1) * 0.56 * S;
            const shard = markFloat(makeMesh(`orbit_obsidian_shard_${oi + 1}`, shardGeo, matObsidian));
            shard.position.set(Math.cos(ang) * rRad, yPos, Math.sin(ang) * rRad);
            shard.rotation.set(0.24 * Math.sin(ang), -ang, 0.22 * Math.cos(ang));
            shard.scale.setScalar(oi % 2 === 0 ? 1.0 : 0.78);
            ringOuterPivot.add(shard);
        }
        for (let ni = 0; ni < 3; ni++) {
            const ang = (ni / 3) * Math.PI * 2 + 0.72;
            const nod = markFloat(makeMesh(`orbit_ember_nodule_${ni + 1}`, noduleGeo, matGlow, false));
            nod.position.set(Math.cos(ang) * (L.rOrbit * 0.78), (ni - 1) * 0.42 * S, Math.sin(ang) * (L.rOrbit * 0.78));
            ringOuterPivot.add(nod);
        }
        shardGeo.dispose();
        noduleGeo.dispose();
    }

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.35 * S], [0, 0, 0], { accepts: ['character_npc', 'vfx_status'] });
    addSocket('roof_mount', floatPivot, [0, L.monoH * 0.56 + 0.38 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_core', corePivot, [0, 0, 0.32 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider(plinthBase, { name: 'col_crater_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([lowerKeel, upperCrown, fleshCore], { name: 'col_monolith_levitating', type: 'box', parentNode: floatPivot, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}