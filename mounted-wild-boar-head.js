// Asset: mounted_wild_boar_head | Pack: animal_wild | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'mounted_wild_boar_head',
    name: 'Mounted Wild Boar Head',
    pack: 'animal_wild',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'wall', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['decorative_trophy', 'wall_mount', 'cozy_lodge'],
    sceneTags: ['wild_boar', 'animal', 'trophy', 'plaque', 'hunting', 'lodge', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
    parameters: {
        woodTone: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'dark_walnut', 'royal_mahogany'] },
        tusksLength: { type: 'select', group: 'proportion', default: 'rugged', options: ['compact', 'rugged', 'beast_mode'] },
        furStyle: { type: 'select', group: 'structure', default: 'classic_mane', options: ['classic_mane', 'clean_shorn'] },
        gildingTier: { type: 'select', group: 'style', default: 'bronze_trim', options: ['rustic_iron', 'bronze_trim', 'gilded_royal'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Lodge Boar', values: { woodTone: 'warm_oak', tusksLength: 'rugged', furStyle: 'classic_mane', gildingTier: 'bronze_trim', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Tavern Piglet', values: { woodTone: 'warm_oak', tusksLength: 'compact', furStyle: 'clean_shorn', gildingTier: 'rustic_iron', nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Great Tusker Trophy', values: { woodTone: 'royal_mahogany', tusksLength: 'beast_mode', furStyle: 'classic_mane', gildingTier: 'gilded_royal', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Shadow Beast Trophy', values: { woodTone: 'dark_walnut', tusksLength: 'beast_mode', furStyle: 'classic_mane', gildingTier: 'gilded_royal', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Wilderness Razorback', values: { woodTone: 'dark_walnut', tusksLength: 'rugged', furStyle: 'clean_shorn', gildingTier: 'rustic_iron', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_vinyl_ranger', 'viking_shield_prop', 'bear_skin_rug'],
    trademarkNotice: 'OpenPoly3D, Royalty Free Stylized Collection'
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // Parse options
    const woodTone = pick(options.woodTone, ['warm_oak', 'dark_walnut', 'royal_mahogany'], 'warm_oak');
    const tusksLength = pick(options.tusksLength, ['compact', 'rugged', 'beast_mode'], 'rugged');
    const furStyle = pick(options.furStyle, ['classic_mane', 'clean_shorn'], 'classic_mane');
    const gildingTier = pick(options.gildingTier, ['rustic_iron', 'bronze_trim', 'gilded_royal'], 'bronze_trim');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ woodTone, tusksLength, furStyle, gildingTier, nightMode, scale: S });

    // Master Palette Configurations
    const PALETTES = {
        wood: {
            warm_oak: '#9C6B3F',
            dark_walnut: '#4B3321',
            royal_mahogany: '#6B2D1B'
        },
        metal: {
            rustic_iron: '#3A414A',
            bronze_trim: '#B8860B',
            gilded_royal: '#D4A24C'
        },
        boar_skin: '#5A4338',
        boar_snout: '#D19B84',
        boar_eyes: '#1F1F1F',
        boar_tusks: '#F9F6F0'
    };

    const woodColor = PALETTES.wood[woodTone];
    const metalColor = PALETTES.metal[gildingTier];

    // Master PBR Roughness Materials
    const matWood = makeMat('mat_boar_wood', 'wood_natural', { color: woodColor, roughness: 0.72, metalness: 0.0, microKind: 'wood' });
    const matMetal = makeMat('mat_boar_metal', 'metal_hardware', { color: metalColor, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.85 });
    const matSkin = makeMat('mat_boar_skin', 'organic_skin', { color: PALETTES.boar_skin, roughness: 0.82, metalness: 0.02, microKind: 'leather' });
    const matSnout = makeMat('mat_boar_snout', 'organic_skin', { color: PALETTES.boar_snout, roughness: 0.74, metalness: 0.02 });
    const matTusk = makeMat('mat_boar_tusk', 'organic_skin', { color: PALETTES.boar_tusks, roughness: 0.38, metalness: 0.05, microKind: 'horn_bone' });
    
    // Eyes: Emissive or opaque based on NightMode
    const eyeEmissive = nightMode ? '#FF3B6B' : '#000000';
    const matEyes = makeMat('mat_boar_eyes', 'emissive_core', {
        color: nightMode ? '#FF3B6B' : PALETTES.boar_eyes,
        roughness: 0.12,
        metalness: 0.2,
        emissive: eyeEmissive,
        emissiveIntensity: nightMode ? 1.6 : 0.0,
        dayEmissive: '#000000',
        dayEmissiveIntensity: 0.0,
        nightEmissive: '#FF3B6B',
        nightEmissiveIntensity: 1.6
    });

    // Style hot-reloader callback
    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const wColor = PALETTES.wood[applied.woodTone] || PALETTES.wood.warm_oak;
        const mColor = PALETTES.metal[applied.gildingTier] || PALETTES.metal.bronze_trim;

        if (matByName.mat_boar_wood) matByName.mat_boar_wood.color.set(wColor);
        if (matByName.mat_boar_metal) matByName.mat_boar_metal.color.set(mColor);

        if (matByName.mat_boar_eyes) {
            if (applied.nightMode) {
                matByName.mat_boar_eyes.color.set('#FF3B6B');
                setNightEmissive(matByName.mat_boar_eyes, '#FF3B6B', 1.6);
            } else {
                matByName.mat_boar_eyes.color.set(PALETTES.boar_eyes);
                setDayEmissive(matByName.mat_boar_eyes, '#000000', 0.0);
            }
        }
    });

    // Rigid Layout Specs (Wall mount pivot sits at Z = -0.01 to lean cleanly flat on wall-back satah)
    const L = strictLayout({
        S,
        plaqueW: 0.42 * S,
        plaqueH: 0.54 * S,
        plaqueD: 0.04 * S,
        headRadius: 0.14 * S,
        snoutLen: 0.24 * S,
        snoutW: 0.07 * S,
        tuskR: 0.016 * S,
        tuskL: tusksLength === 'beast_mode' ? 0.14 * S : (tusksLength === 'rugged' ? 0.09 * S : 0.05 * S)
    });

    // Grouping
    const rootGroup = markNamedPart(K.makeGroup('boar_trophy_root'));
    animGroup.add(rootGroup);

    // ==========================================
    // 1. PLACK SANDARAN DINDING (Shield Plaque Backplate)
    // ==========================================
    // Bentuk perisai atau oval tebal, beveled
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.03 * S, {
        segments: 4,
        taper: 0.95,
        taperAnchor: 'bottom'
    }));
    const plaqueMesh = makeMesh('trophy_plaque_backplate', plaqueGeo, matWood);
    // Letak betul-betul di satah dinding Z=0
    plaqueMesh.position.set(0, L.plaqueH * 0.5, 0.02 * S);
    rootGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    // Bingkai Logam Plak (Trim Ring around the Shield)
    const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW + 0.016 * S, L.plaqueH + 0.016 * S, 0.018 * S, 0.035 * S, {
        segments: 4,
        taper: 0.95,
        taperAnchor: 'bottom'
    }));
    const trimMesh = makeMesh('trophy_plaque_metal_trim', trimGeo, matMetal);
    trimMesh.position.set(0, L.plaqueH * 0.5, 0.01 * S);
    rootGroup.add(trimMesh);
    trimGeo.dispose();

    // Rivet hiasan di sekeliling plak
    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    const rivetPositions = [
        [-L.plaqueW * 0.42, L.plaqueH * 0.18, L.plaqueD * 0.6],
        [L.plaqueW * 0.42, L.plaqueH * 0.18, L.plaqueD * 0.6],
        [-L.plaqueW * 0.45, L.plaqueH * 0.50, L.plaqueD * 0.6],
        [L.plaqueW * 0.45, L.plaqueH * 0.50, L.plaqueD * 0.6],
        [-L.plaqueW * 0.40, L.plaqueH * 0.82, L.plaqueD * 0.6],
        [L.plaqueW * 0.40, L.plaqueH * 0.82, L.plaqueD * 0.6],
        [0, L.plaqueH * 0.92, L.plaqueD * 0.6]
    ];
    rivetPositions.forEach((pos, idx) => {
        const rivet = makeMesh(`trophy_rivet_${idx + 1}`, rivetGeo, matMetal);
        rivet.position.set(pos[0], pos[1], pos[2]);
        rootGroup.add(rivet);
    });
    rivetGeo.dispose();

    // ==========================================
    // 2. KEPALA BABI HUTAN (The Wild Boar Head)
    // ==========================================
    const headOffset = K.makeOffsetGroup(rootGroup, 'boar_head_offset', {
        rot: [-0.08, 0, 0], // Dongak sedikit ke depan untuk visual yang dramatik
        pos: [0, L.plaqueH * 0.5, L.plaqueD * 0.9]
    });

    // Cranium utama (bulat g2 beveled)
    const craniumGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headRadius * 2.1, L.headRadius * 2.3, L.headRadius * 2.0, 0.06 * S, {
        segments: 4,
        taper: 0.86,
        taperAnchor: 'top'
    }));
    const craniumMesh = makeMesh('boar_head_cranium', craniumGeo, matSkin);
    craniumMesh.position.set(0, 0, L.headRadius);
    headOffset.add(craniumMesh);
    craniumGeo.dispose();

    // Muncung Panjang Babi Hutan (Snout)
    // Berbentuk kon beveled yang meruncing ke depan
    const snoutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.headRadius * 0.85, 0],
        [L.headRadius * 0.72, L.snoutLen * 0.4],
        [L.snoutW * 1.3, L.snoutLen * 0.88],
        [L.snoutW, L.snoutLen],
        [0, L.snoutLen]
    ], 16));
    const snoutMesh = makeMesh('boar_head_snout', snoutGeo, matSkin);
    // Halakan ke arah +Z (Z-Forward)
    snoutMesh.rotation.x = Math.PI * 0.5;
    snoutMesh.position.set(0, -0.02 * S, L.headRadius * 0.9);
    headOffset.add(snoutMesh);
    snoutGeo.dispose();

    // Pad Hidung (The Flat Snout Disk)
    const snoutPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.snoutW * 2.2, L.snoutW * 1.8, 0.022 * S, 0.008 * S, {
        segments: 3
    }));
    const snoutPadMesh = makeMesh('boar_head_snout_pad', snoutPadGeo, matSnout);
    snoutPadMesh.position.set(0, -0.02 * S, L.headRadius * 0.9 + L.snoutLen + 0.008 * S);
    headOffset.add(snoutPadMesh);
    snoutPadGeo.dispose();

    // Lubang Hidung (Nostrils)
    const nostrilGeo = new THREE.SphereGeometry(0.008 * S, 6, 6);
    for (let i = 0; i < 2; i++) {
        const sign = i === 0 ? 1 : -1;
        const nostril = makeMesh(`boar_nostril_${i + 1}`, nostrilGeo, matMetal);
        nostril.scale.set(1, 1, 0.4);
        nostril.position.set(sign * 0.024 * S, -0.02 * S, L.headRadius * 0.9 + L.snoutLen + 0.016 * S);
        headOffset.add(nostril);
    }
    nostrilGeo.dispose();

    // ==========================================
    // 3. TARING DAN GIGI (Tusks)
    // ==========================================
    // Taring Melengkung ke Atas (Upward curving tusks)
    // Menggunakan makeTaperedTube untuk lengkungan licin
    const buildTusk = (side) => {
        const sign = side === 'r' ? 1 : -1;
        const tuskPoints = [];
        const steps = 6;
        
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const angle = t * Math.PI * 0.42; // Lengkungan ke atas
            
            // Profil koordinat lengkungan taring
            const tx = sign * (L.snoutW * 1.1 + Math.sin(angle) * L.tuskL * 0.4);
            const ty = -0.02 * S + Math.sin(angle) * L.tuskL * 0.6;
            const tz = L.headRadius * 1.3 + L.snoutLen * 0.6 + (1.0 - Math.cos(angle)) * L.tuskL * 0.5;
            
            tuskPoints.push([tx, ty, tz]);
        }

        // Radii mengecil ke arah hujung taring (tusk tip)
        const radii = tuskPoints.map((_, idx) => L.tuskR * (1.0 - (idx / steps) * 0.85));
        const tuskGeo = makeTaperedTube(tuskPoints, radii, 8, 8, { profile: 'round' });
        const tuskMesh = makeMesh(`boar_tusk_${side}`, tuskGeo, matTusk);
        headOffset.add(tuskMesh);
        tuskGeo.dispose();
    };

    buildTusk('l');
    buildTusk('r');

    // ==========================================
    // 4. MATA DAN TELINGA (Eyes & Ears)
    // ==========================================
    // Mata Stylized Chibi
    const eyeGeo = new THREE.SphereGeometry(0.018 * S, 12, 10);
    for (let i = 0; i < 2; i++) {
        const sign = i === 0 ? 1 : -1;
        const eye = makeMesh(`boar_eye_${i + 1}`, eyeGeo, matEyes);
        eye.position.set(sign * L.headRadius * 0.85, L.headRadius * 0.28, L.headRadius * 0.95);
        headOffset.add(eye);
    }
    eyeGeo.dispose();

    // Alis tebal liar (Bushy Brow ridge)
    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headRadius * 0.8, 0.035 * S, 0.03 * S, 0.008 * S));
    for (let i = 0; i < 2; i++) {
        const sign = i === 0 ? 1 : -1;
        const brow = makeMesh(`boar_brow_${i + 1}`, browGeo, matSkin);
        brow.position.set(sign * L.headRadius * 0.8, L.headRadius * 0.42, L.headRadius * 1.05);
        brow.rotation.y = -sign * 0.15;
        brow.rotation.z = sign * 0.1;
        headOffset.add(brow);
    }
    browGeo.dispose();

    // Telinga Lebar Babi Hutan (Feral floppy/alert ears)
    const buildEar = (side) => {
        const sign = side === 'r' ? 1 : -1;
        const earPoints = [
            [sign * L.headRadius * 0.8, L.headRadius * 0.6, L.headRadius * 0.5],
            [sign * L.headRadius * 1.6, L.headRadius * 0.9, L.headRadius * 0.2],
            [sign * L.headRadius * 2.2, L.headRadius * 1.0, -L.headRadius * 0.1],
            [sign * L.headRadius * 1.8, L.headRadius * 0.4, -L.headRadius * 0.2],
            [sign * L.headRadius * 0.9, L.headRadius * 0.3, L.headRadius * 0.3]
        ];
        
        const earGeo = makeTaperedTube(earPoints, [0.012 * S, 0.024 * S, 0.038 * S, 0.02 * S, 0.012 * S], 8, 6, {
            profile: 'strap',
            aspect: 1.6
        });
        const earMesh = makeMesh(`boar_ear_${side}`, earGeo, matSkin);
        headOffset.add(earMesh);
        earGeo.dispose();
    };

    buildEar('l');
    buildEar('r');

    // ==========================================
    // 5. BULU KASAR / CREST (Stylized Boar Mane)
    // ==========================================
    if (furStyle === 'classic_mane') {
        const manePoints = [];
        const maneCount = 6;
        for (let i = 0; i <= maneCount; i++) {
            const t = i / maneCount;
            // Alur mane dari atas dahi hingga ke plak kayu belakang
            const mx = 0;
            const my = L.headRadius * 0.8 + Math.sin(t * Math.PI) * 0.04 * S;
            const mz = L.headRadius * 0.3 + (1.0 - t) * L.headRadius * 1.2;
            manePoints.push([mx, my, mz]);
        }

        const maneRadii = manePoints.map((_, idx) => {
            const t = idx / maneCount;
            return 0.035 * S * Math.sin(t * Math.PI + 0.2);
        });

        const maneGeo = makeTaperedTube(manePoints, maneRadii, 8, 6, {
            profile: 'ribbon',
            aspect: 2.2 // Tebal di tengah, tirus di sisi
        });
        const maneMesh = makeMesh('boar_mane', maneGeo, matWood); // Gunakan tekstur kayu gelap untuk mane kontras
        headOffset.add(maneMesh);
        maneGeo.dispose();
    }

    // ==========================================
    // 6. SOKET & AUTO COLLIDERS
    // ==========================================
    // Soket interaksi utama (contoh: untuk dipasang plaque plaque/trophy, atau jika mahu diletak hiasan lilin dll)
    addSocket('mount_wall_center', rootGroup, [0, L.plaqueH * 0.5, 0], [0, 0, 0], { provides: 'wall_mount' });
    addSocket('trophy_focal_point', headOffset, [0, 0, L.headRadius * 1.5], [0, 0, 0], { provides: 'gaze_target' });

    // Tambah collider prop
    addAutoCollider(rootGroup, { name: 'col_trophy_plaque', type: 'box', parentNode: rootGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'wall-back', // Jajaran rapat dinding belakang
        rigMetrics: {}
    });
}